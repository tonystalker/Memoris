export default function ScreenshotNode() {
  return (
    <div className="relative w-[320px] rounded-[16px] bg-[rgba(255,255,255,0.85)] backdrop-blur-xl p-2 shadow-[0_20px_40px_-10px_rgba(54,8,2,0.1),0_0_1px_rgba(54,8,2,0.2)] border border-[rgba(255,255,255,0.5)] overflow-hidden">
      <div className="w-full h-[140px] rounded-[10px] bg-[#fdfdfc] border border-[rgba(54,8,2,0.05)] relative overflow-hidden flex flex-col p-4 gap-2">
        <div className="w-3/4 h-2 bg-[#ececec] rounded-full" />
        <div className="w-full h-2 bg-[#ececec] rounded-full" />
        <div className="w-5/6 h-2 bg-[#ececec] rounded-full" />
        <div className="w-full h-2 bg-[#ececec] rounded-full" />
        
        {/* Animated OCR Scanline (Controlled by GSAP later) */}
        <div id="ocr-scanline" className="absolute top-0 left-0 w-full h-[2px] bg-signal-orange opacity-0" style={{ boxShadow: '0 0 10px #f73b20' }} />
      </div>
      <div className="px-2 py-3 flex items-center justify-between">
        <span className="text-[10px] font-medium uppercase tracking-wider text-ash-grey">Screenshot</span>
        <span className="text-[10px] text-ash-grey">1.2 MB</span>
      </div>
    </div>
  )
}
