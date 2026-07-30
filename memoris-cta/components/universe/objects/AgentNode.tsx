export default function AgentNode({ label }: { label: string }) {
  return (
    <div className="w-[120px] rounded-[12px] bg-[#1a1a1a] p-3 shadow-lg border border-[rgba(255,255,255,0.1)] flex items-center justify-center gap-2">
      <div className="w-2 h-2 rounded-full bg-signal-orange animate-pulse" />
      <span className="text-[11px] font-medium text-white">{label}</span>
    </div>
  )
}
