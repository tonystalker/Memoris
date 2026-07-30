export default function BookmarkNode() {
  return (
    <div className="w-[280px] rounded-[16px] bg-[rgba(255,255,255,0.85)] backdrop-blur-xl p-4 shadow-[0_20px_40px_-10px_rgba(54,8,2,0.1),0_0_1px_rgba(54,8,2,0.2)] border border-[rgba(255,255,255,0.5)]">
      <div className="flex gap-3">
        <div className="w-1 h-full min-h-[40px] bg-ash-grey rounded-full shrink-0" />
        <div>
          <div className="text-[12px] font-medium text-ink-roast mb-1">X Thread (Bookmark)</div>
          <div className="text-[11px] text-ink-roast opacity-60 leading-relaxed">
            Why vector databases are becoming standard for modern full-stack...
          </div>
        </div>
      </div>
    </div>
  )
}
