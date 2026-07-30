/**
 * Footer — Expanded premium footer with wordmark, newsletter, tagline, and social links.
 * Server Component.
 */

import EmailCapture from '@/components/ui/EmailCapture'

export default function Footer() {
  return (
    <footer className="bg-paper-white border-t border-[rgba(54,8,2,0.06)] pt-32 pb-16">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-24">
          <div className="lg:col-span-2">
            <span className="text-2xl font-medium tracking-[0.02em] text-ink-roast block mb-3">Memoris</span>
            <span className="text-base tracking-[0.02em] text-ink-roast opacity-70 block max-w-sm leading-relaxed mb-8">
              Everything you save.
              <br />
              One place to find it.
            </span>
            <div className="max-w-xs">
              <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-ash-grey block mb-3">
                Stay updated
              </span>
              <EmailCapture source="footer" buttonLabel="Subscribe" successMessage="Subscribed!" />
            </div>
          </div>
          
          <div>
            <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-ash-grey block mb-6">
              Product
            </span>
            <ul className="space-y-4">
              <li><a href="#" className="text-sm text-ink-roast opacity-70 hover:opacity-100 hover:text-signal-orange transition-colors">Features</a></li>
              <li><a href="#" className="text-sm text-ink-roast opacity-70 hover:opacity-100 hover:text-signal-orange transition-colors">Use Cases</a></li>
              <li><a href="#pricing" className="text-sm text-ink-roast opacity-70 hover:opacity-100 hover:text-signal-orange transition-colors">Pricing</a></li>
              <li><a href="#" className="text-sm text-ink-roast opacity-70 hover:opacity-100 hover:text-signal-orange transition-colors">Changelog</a></li>
            </ul>
          </div>

          <div>
            <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-ash-grey block mb-6">
              Company
            </span>
            <ul className="space-y-4">
              <li><a href="#" className="text-sm text-ink-roast opacity-70 hover:opacity-100 hover:text-signal-orange transition-colors">About</a></li>
              <li><a href="#" className="text-sm text-ink-roast opacity-70 hover:opacity-100 hover:text-signal-orange transition-colors">Blog</a></li>
              <li><a href="https://x.com/" target="_blank" rel="noopener noreferrer" className="text-sm text-ink-roast opacity-70 hover:opacity-100 hover:text-signal-orange transition-colors flex items-center gap-1.5">X / Twitter</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-[rgba(54,8,2,0.06)] gap-4">
          <p className="text-xs text-ash-grey">
            © {new Date().getFullYear()} Memoris. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-ash-grey hover:text-ink-roast transition-colors">Privacy</a>
            <a href="#" className="text-xs text-ash-grey hover:text-ink-roast transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
