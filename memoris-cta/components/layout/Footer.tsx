/**
 * Footer — Minimal footer with wordmark, tagline, and social links.
 * Server Component — no animations, no client code.
 */

export default function Footer() {
  return (
    <footer className="max-w-[1200px] mx-auto px-6 py-12 flex items-center justify-between flex-wrap gap-4 border-t border-[rgba(54,8,2,0.06)]">
      <div className="flex flex-col gap-1">
        <span className="text-base font-medium tracking-[0.02em] text-[#360802]">Memoris</span>
        <span className="text-sm tracking-[0.03em] text-[#ababab]">
          Everything you save. One place to find it.
        </span>
      </div>

      <div className="flex items-center gap-2">
        <a
          href="https://x.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Follow Memoris on X (Twitter)"
          className="inline-flex items-center gap-1.5 text-sm text-[#ababab] px-3 py-2 rounded-lg transition-colors duration-200 hover:text-[#f73b20] hover:bg-[rgba(247,59,32,0.05)]"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
          <span>X / Twitter</span>
        </a>
      </div>

      <p className="w-full text-xs text-[#ababab] mt-2">
        © {new Date().getFullYear()} Memoris. All rights reserved.
      </p>
    </footer>
  )
}
