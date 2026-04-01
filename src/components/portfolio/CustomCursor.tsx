import { useEffect, useRef, useState } from "react";

const CustomCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const mouse = useRef({ x: 0, y: 0 });
  const trailPos = useRef({ x: 0, y: 0 });
  const rafId = useRef<number>(0);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${e.clientX - 5}px, ${e.clientY - 5}px)`;
      }
    };

    const animate = () => {
      trailPos.current.x += (mouse.current.x - trailPos.current.x) * 0.15;
      trailPos.current.y += (mouse.current.y - trailPos.current.y) * 0.15;
      if (trailRef.current) {
        trailRef.current.style.transform = `translate(${trailPos.current.x - 16}px, ${trailPos.current.y - 16}px)`;
      }
      rafId.current = requestAnimationFrame(animate);
    };

    const onEnter = (e: Event) => {
      const target = e.target as HTMLElement;
      if (target.matches("a, button, [role='button'], input, textarea, select, [data-clickable]") ||
          target.closest("a, button, [role='button']")) {
        setIsHovering(true);
      }
    };

    const onLeave = () => setIsHovering(false);

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onEnter);
    document.addEventListener("mouseout", onLeave);
    rafId.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onEnter);
      document.removeEventListener("mouseout", onLeave);
      cancelAnimationFrame(rafId.current);
    };
  }, []);

  return (
    <>
      <style>{`* { cursor: none !important; }`}</style>
      {/* Main dot */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{
          width: isHovering ? 14 : 10,
          height: isHovering ? 14 : 10,
          borderRadius: "50%",
          backgroundColor: isHovering ? "hsl(43 72% 55%)" : "hsl(43 72% 55% / 0.9)",
          boxShadow: isHovering
            ? "0 0 16px hsl(43 72% 55% / 0.6), 0 0 30px hsl(43 72% 55% / 0.3)"
            : "0 0 8px hsl(43 72% 55% / 0.3)",
          transition: "width 0.25s, height 0.25s, box-shadow 0.25s, background-color 0.25s",
        }}
      />
      {/* Trail ring */}
      <div
        ref={trailRef}
        className="fixed top-0 left-0 pointer-events-none z-[9998]"
        style={{
          width: isHovering ? 44 : 32,
          height: isHovering ? 44 : 32,
          borderRadius: "50%",
          border: `1px solid hsl(43 72% 55% / ${isHovering ? 0.5 : 0.2})`,
          boxShadow: isHovering ? "0 0 12px hsl(43 72% 55% / 0.15)" : "none",
          transition: "width 0.3s, height 0.3s, border-color 0.3s, box-shadow 0.3s",
        }}
      />
    </>
  );
};

export default CustomCursor;
