/**
 * Infinite horizontal ticker — duplicates children so the loop is seamless.
 * speed: pixels per second (default 50)
 * reverse: scroll right-to-left (default) or left-to-right
 */
export default function Marquee({ children, speed = 50, reverse = false, className = '' }) {
  const duration = `${10000 / speed}s`;

  return (
    <div
      className={`scroll-none ${className}`}
      style={{ overflow: 'hidden', display: 'flex', width: '100%' }}
    >
      <div
        style={{
          display: 'flex',
          flexShrink: 0,
          minWidth: '100%',
          animation: `marquee ${duration} linear infinite`,
          animationDirection: reverse ? 'reverse' : 'normal',
          willChange: 'transform',
        }}
      >
        {/* Duplicate so the loop is seamless */}
        <div style={{ display: 'flex', flexShrink: 0 }}>{children}</div>
        <div style={{ display: 'flex', flexShrink: 0 }} aria-hidden>{children}</div>
      </div>
    </div>
  );
}
