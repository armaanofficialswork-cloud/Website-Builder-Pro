import { useEffect, useRef, useState } from "react";

export function CursorBubble() {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: -100, y: -100 });
  const outer = useRef({ x: -100, y: -100 });
  const rafId = useRef<number>(0);
  const [isTouch, setIsTouch] = useState(true);

  useEffect(() => {
    // Only activate on pointer devices — skip entirely on touch/mobile
    const mq = window.matchMedia("(pointer: fine)");
    if (!mq.matches) return;
    setIsTouch(false);

    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (innerRef.current) {
        innerRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      }
    };

    const loop = () => {
      // Outer bubble trails with easing
      outer.current.x += (pos.current.x - outer.current.x) * 0.12;
      outer.current.y += (pos.current.y - outer.current.y) * 0.12;
      if (outerRef.current) {
        outerRef.current.style.transform = `translate(${outer.current.x}px, ${outer.current.y}px)`;
      }
      rafId.current = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    rafId.current = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafId.current);
    };
  }, []);

  if (isTouch) return null;

  return (
    <>
      {/* Outer trailing ring */}
      <div
        ref={outerRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 36,
          height: 36,
          borderRadius: "50%",
          border: "1.5px solid rgba(245,166,35,0.55)",
          pointerEvents: "none",
          zIndex: 9999,
          willChange: "transform",
          marginLeft: -18,
          marginTop: -18,
        }}
      />
      {/* Inner sharp dot */}
      <div
        ref={innerRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 8,
          height: 8,
          borderRadius: "50%",
          background: "rgba(245,166,35,0.9)",
          pointerEvents: "none",
          zIndex: 9999,
          willChange: "transform",
          marginLeft: -4,
          marginTop: -4,
          transition: "transform 0.04s linear",
        }}
      />
    </>
  );
}
