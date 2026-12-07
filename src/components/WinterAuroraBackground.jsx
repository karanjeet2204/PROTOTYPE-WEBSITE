const STARS = [
  { top: '6%', left: '8%', size: 2 },
  { top: '12%', left: '22%', size: 1.5 },
  { top: '9%', left: '37%', size: 2 },
  { top: '15%', left: '54%', size: 1.5 },
  { top: '7%', left: '68%', size: 2 },
  { top: '14%', left: '84%', size: 2 },
  { top: '24%', left: '14%', size: 1.5 },
  { top: '28%', left: '44%', size: 2 },
  { top: '22%', left: '76%', size: 1.5 },
  { top: '34%', left: '91%', size: 2 },
  { top: '46%', left: '6%', size: 1.5 },
  { top: '52%', left: '62%', size: 1.5 },
  { top: '64%', left: '28%', size: 2 },
  { top: '72%', left: '82%', size: 1.5 },
  { top: '84%', left: '16%', size: 2 },
  { top: '88%', left: '51%', size: 1.5 },
];

export default function WinterAuroraBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-gradient-to-b from-[#060908] via-[#0B110F] to-[#070A09]"
      style={{ contain: 'strict' }}
    >
      {/* Static Starfield (zero per-frame repaint) */}
      {STARS.map((star, idx) => (
        <span
          key={idx}
          className="absolute rounded-full bg-[#F5F1EA]/55"
          style={{
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
          }}
        />
      ))}

      {/* Primary Feathered Aurora Curtain (no expensive CSS blur filter) */}
      <div
        className="aurora-ribbon-one absolute -top-[22%] -left-[15%] h-[76vh] w-[130vw]"
        style={{
          willChange: 'transform',
          background:
            'radial-gradient(ellipse 65% 55% at 35% 45%, rgba(56, 178, 126, 0.24) 0%, rgba(36, 126, 94, 0.14) 32%, rgba(114, 78, 148, 0.08) 56%, rgba(11, 17, 15, 0) 76%)',
        }}
      />

      {/* Secondary Amethyst-Violet & Mint Aurora Drift */}
      <div
        className="aurora-ribbon-two absolute top-[12%] -right-[18%] h-[70vh] w-[115vw]"
        style={{
          willChange: 'transform',
          background:
            'radial-gradient(ellipse 60% 52% at 65% 45%, rgba(124, 86, 168, 0.20) 0%, rgba(62, 164, 125, 0.14) 34%, rgba(212, 140, 84, 0.05) 56%, rgba(11, 17, 15, 0) 76%)',
        }}
      />

      {/* Lower Valley Ambient Aurora Mist */}
      <div
        className="aurora-ribbon-one absolute -bottom-[24%] left-[4%] h-[60vh] w-[105vw]"
        style={{
          willChange: 'transform',
          animationDelay: '-6s',
          background:
            'radial-gradient(ellipse 65% 55% at 50% 50%, rgba(44, 146, 108, 0.15) 0%, rgba(110, 74, 142, 0.09) 42%, rgba(7, 10, 9, 0) 74%)',
        }}
      />
    </div>
  );
}
