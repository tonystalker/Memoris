export default function BackgroundAmbient() {
  return (
    <div className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden bg-paper-white" aria-hidden="true">
      {/* Moving gradients */}
      <div 
        className="absolute w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] rounded-full blur-[120px] opacity-40 mix-blend-multiply will-animate"
        style={{
          background: 'radial-gradient(circle, rgba(247,59,32,0.15) 0%, rgba(247,59,32,0) 70%)',
          animation: 'ambient-float-1 20s ease-in-out infinite alternate',
          top: '-20%',
          left: '-10%'
        }}
      />
      <div 
        className="absolute w-[100vw] h-[100vw] max-w-[1000px] max-h-[1000px] rounded-full blur-[140px] opacity-40 mix-blend-multiply will-animate"
        style={{
          background: 'radial-gradient(circle, rgba(245,255,187,0.8) 0%, rgba(245,255,187,0) 70%)',
          animation: 'ambient-float-2 25s ease-in-out infinite alternate-reverse',
          bottom: '-30%',
          right: '-20%'
        }}
      />
      <div 
        className="absolute w-[60vw] h-[60vw] max-w-[600px] max-h-[600px] rounded-full blur-[100px] opacity-30 mix-blend-multiply will-animate"
        style={{
          background: 'radial-gradient(circle, rgba(188,255,187,0.7) 0%, rgba(188,255,187,0) 70%)',
          animation: 'ambient-float-3 18s ease-in-out infinite alternate',
          top: '40%',
          left: '40%'
        }}
      />
      
      {/* High-frequency SVG grain noise overlay */}
      <div 
        className="absolute inset-0 opacity-[0.045] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
        }}
      />
    </div>
  )
}
