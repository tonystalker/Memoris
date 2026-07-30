export default function SearchNode() {
  return (
    <div className="w-[360px] rounded-[24px] bg-[rgba(255,255,255,0.95)] backdrop-blur-2xl p-6 shadow-[0_30px_60px_-15px_rgba(54,8,2,0.15),0_0_1px_rgba(54,8,2,0.2)] border border-[rgba(255,255,255,0.8)]">
      <div className="flex items-center gap-3 border-b border-[rgba(54,8,2,0.06)] pb-5 mb-5">
        <div className="w-10 h-10 rounded-[12px] bg-[rgba(247,59,32,0.1)] flex items-center justify-center">
          <svg width="18" height="18" viewBox="0 0 14 14" fill="none">
            <circle cx="6" cy="6" r="4.5" stroke="#f73b20" strokeWidth="1.5" />
            <path d="M9.5 9.5l3 3" stroke="#f73b20" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
        <div>
          <div className="text-[14px] font-medium text-ink-roast">Memoris AI Search</div>
          <div className="text-[12px] text-ash-grey font-mono mt-0.5" id="search-typewriter">
            "Papers on semantic search"
          </div>
        </div>
      </div>
      
      <div className="space-y-4" id="search-results">
        <div className="p-4 rounded-[16px] bg-[rgba(54,8,2,0.02)] flex gap-4">
          <div className="w-1 h-full min-h-[48px] bg-signal-orange rounded-full shrink-0" />
          <div>
            <div className="text-[13px] font-medium text-ink-roast mb-1.5">Architecture Doc</div>
            <div className="text-[12px] text-ink-roast opacity-60 leading-relaxed">
              Embeddings are stored in pgvector and queried via LangChain for contextual...
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
