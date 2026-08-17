import React, { useEffect, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [trailPos, setTrailPos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [hoverText, setHoverText] = useState<string>('');
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let animationFrameId: number;

    const onMouseMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      // Check if hovering over clickable elements
      const target = e.target as HTMLElement | null;
      if (target) {
        const clickable = target.closest('a, button, input, textarea, select, [role="button"], .cursor-hover');
        if (clickable) {
          setIsHovered(true);
          const dataHover = clickable.getAttribute('data-cursor');
          setHoverText(dataHover || '');
        } else {
          setIsHovered(false);
          setHoverText('');
        }
      }
    };

    const onMouseDown = () => setIsMouseDown(true);
    const onMouseUp = () => setIsMouseDown(false);
    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    // Smooth trailing animation loop
    const render = () => {
      setTrailPos((prev) => ({
        x: prev.x + (pos.x - prev.x) * 0.18,
        y: prev.y + (pos.y - prev.y) * 0.18,
      }));
      animationFrameId = requestAnimationFrame(render);
    };
    render();

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      cancelAnimationFrame(animationFrameId);
    };
  }, [pos.x, pos.y, isVisible]);

  if (!isVisible) return null;

  return (
    <>
      {/* Whole Website Mouse-Following Ambient Light Field */}
      <div
        className="fixed top-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none z-30 transition-opacity duration-500 hidden md:block"
        style={{
          transform: `translate3d(${trailPos.x - 250}px, ${trailPos.y - 250}px, 0)`,
          background: 'radial-gradient(circle, rgba(15, 61, 46, 0.18) 0%, rgba(197, 160, 89, 0.05) 40%, rgba(10, 10, 10, 0) 70%)',
          filter: 'blur(30px)',
        }}
      />

      {/* Main Cursor Outer Smooth Ring */}
      <div
        className={`fixed top-0 left-0 rounded-full pointer-events-none z-50 transition-transform duration-100 ease-out flex items-center justify-center hidden md:flex ${
          isHovered
            ? 'w-14 h-14 border border-[#C5A059] bg-[#0F3D2E]/40 backdrop-blur-sm shadow-lg shadow-[#0F3D2E]/50 scale-125'
            : isMouseDown
            ? 'w-8 h-8 border border-[#10B981] bg-[#10B981]/20 scale-90'
            : 'w-10 h-10 border border-[#C5A059]/60 bg-transparent'
        }`}
        style={{
          transform: `translate3d(${trailPos.x - (isHovered ? 28 : 20)}px, ${
            trailPos.y - (isHovered ? 28 : 20)
          }px, 0)`,
        }}
      >
        {hoverText && (
          <span className="text-[9px] font-mono uppercase tracking-tighter text-[#E5C158] font-bold text-center px-1 animate-in fade-in duration-200">
            {hoverText}
          </span>
        )}
      </div>

      {/* Center Precise Golden Pointer Dot */}
      <div
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-[#E5C158] pointer-events-none z-50 hidden md:block shadow-sm shadow-[#E5C158]"
        style={{
          transform: `translate3d(${pos.x - 4}px, ${pos.y - 4}px, 0)`,
        }}
      />
    </>
  );
};
