export default function AITagNode({ label }: { label: string }) {
  return (
    <div className="px-3 py-1.5 rounded-[8px] bg-white text-[11px] text-signal-orange shadow-[0_4px_12px_rgba(54,8,2,0.05),0_0_1px_rgba(54,8,2,0.1)] font-medium uppercase tracking-wider flex items-center gap-1.5">
      <svg width="10" height="10" viewBox="0 0 14 14" fill="none">
         <path d="M7 1v12M1 7h12" stroke="#f73b20" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      {label}
    </div>
  )
}
