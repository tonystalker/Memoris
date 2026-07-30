export default function CodeSnippetNode() {
  return (
    <div className="w-[260px] rounded-[16px] bg-[#1e1e1e] p-5 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25),0_0_1px_rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.05)]">
      <div className="flex gap-1.5 mb-4">
        <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
      </div>
      <div className="font-mono text-[11px] text-[#d4d4d4] leading-relaxed">
        <span className="text-[#569cd6]">const</span> results = <span className="text-[#569cd6]">await</span> db.query(
        <br/>
        &nbsp;&nbsp;<span className="text-[#ce9178]">'semantic_search'</span>,
        <br/>
        &nbsp;&nbsp;vectorized_input
        <br/>
        )
      </div>
    </div>
  )
}
