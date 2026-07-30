/**
 * POST /api/waitlist
 *
 * Accepts: { email: string, source: string }
 * - Rate limits: 5 requests per IP per 60-second window
 * - Validates email format server-side
 * - Upserts into Supabase waitlist_signups with sources array accumulation
 * - Sends Resend notification to trymemoris@gmail.com on new signup
 * - Returns: { ok: true, alreadyRegistered: boolean } or error JSON
 */

import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { Resend } from 'resend'

// ---------------------------------------------------------------------------
// Rate limiter — in-memory, per-IP, 5 req / 60s
// Works correctly on Vercel (single function instance per request)
// ---------------------------------------------------------------------------
const rateLimitMap = new Map<string, { count: number; resetAt: number }>()
const RATE_LIMIT = 5
const RATE_WINDOW_MS = 60_000

function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const entry = rateLimitMap.get(ip)

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS })
    return true
  }

  if (entry.count >= RATE_LIMIT) {
    return false
  }

  entry.count++
  return true
}

// ---------------------------------------------------------------------------
// Email format validation
// ---------------------------------------------------------------------------
function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
}

// ---------------------------------------------------------------------------
// Resend client (lazy init — only instantiated when env var is present)
// ---------------------------------------------------------------------------
let resend: Resend | null = null
function getResend(): Resend {
  if (!resend) {
    const key = process.env.RESEND_API_KEY
    if (!key) throw new Error('Missing RESEND_API_KEY')
    resend = new Resend(key)
  }
  return resend
}

// ---------------------------------------------------------------------------
// Route handler
// ---------------------------------------------------------------------------
export async function POST(req: NextRequest) {
  // 1. Rate limiting
  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? 'unknown'

  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { ok: false, error: 'Too many requests. Please wait a moment.' },
      { status: 429 }
    )
  }

  // 2. Parse body
  let body: { email?: string; source?: string }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid request body.' },
      { status: 400 }
    )
  }

  const email = (body.email ?? '').trim().toLowerCase()
  const source = (body.source ?? 'unknown').trim()

  // 3. Server-side email validation
  if (!isValidEmail(email)) {
    return NextResponse.json(
      { ok: false, error: 'Invalid email address.' },
      { status: 422 }
    )
  }

  // 4. Upsert into Supabase with source accumulation
  // ON CONFLICT: append source to sources array only if not already present
  const { data, error } = await supabase.rpc('upsert_waitlist', {
    p_email: email,
    p_source: source,
  })

  if (error) {
    console.error('[waitlist] Supabase error:', error)
    return NextResponse.json(
      { ok: false, error: 'Database error. Please try again.' },
      { status: 500 }
    )
  }

  const alreadyRegistered = data?.already_registered ?? false

  // 5. Send Resend notification only for brand-new signups
  let emailError: string | null = null
  if (!alreadyRegistered) {
    try {
      const notificationEmail = process.env.NOTIFICATION_EMAIL ?? 'trymemoris@gmail.com'
      const result = await getResend().emails.send({
        // 'onboarding@resend.dev' is Resend's shared sandbox domain.
        // It only delivers to the email address registered on your Resend account.
        // To send to any address, verify a custom domain at resend.com/domains.
        from: 'Memoris Waitlist <onboarding@resend.dev>',
        to: [notificationEmail],
        subject: `🎉 New waitlist signup — ${source}`,
        html: `
          <div style="font-family: sans-serif; max-width: 480px; padding: 32px; color: #360802;">
            <h2 style="margin: 0 0 16px; font-size: 24px;">New signup</h2>
            <p style="margin: 0 0 8px;"><strong>Email:</strong> ${email}</p>
            <p style="margin: 0 0 8px;"><strong>Source:</strong> ${source}</p>
            <p style="margin: 0; color: #ababab; font-size: 12px;">
              ${new Date().toISOString()}
            </p>
          </div>
        `,
      })
      if (result.error) {
        emailError = `${result.error.name}: ${result.error.message}`
        console.error('[waitlist] Resend error:', result.error)
      }
    } catch (resendError) {
      emailError = resendError instanceof Error ? resendError.message : String(resendError)
      console.error('[waitlist] Resend exception:', resendError)
    }
  }

  return NextResponse.json({ ok: true, alreadyRegistered, emailError }, { status: 200 })
}
