import { useEffect, useRef } from "react";

/**
 * A small dashed ring with a glowing dot that trails the mouse cursor,
 * in the style of React Bits' cursor components.
 *
 * Usage: render <CursorGlow /> once near the top of App.jsx so it sits
 * above everything else on the page.
 */
export default function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Skip on touch devices — there's no cursor to follow
    if (!window.matchMedia("(pointer: fine)").matches) return;

    // Keep the glow off-screen until we receive a real cursor position.
    let mouseX = -100;
    let mouseY = -100;
    let ringX = mouseX;
    let ringY = mouseY;

    const handlePointerMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (glowRef.current) glowRef.current.style.opacity = "1";
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    // Ring eases toward the cursor for a trailing effect;
    // the dot itself stays locked to the exact cursor position.
    let frameId: number;
    const animate = () => {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
      }
      frameId = requestAnimationFrame(animate);
    };
    frameId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 hidden opacity-0 transition-opacity duration-150 md:block"
    >
      <div
        ref={ringRef}
        className="absolute h-10 w-10 rounded-full border border-dashed border-cyan-400/60"
        style={{ left: 0, top: 0 }}
      />
      <div
        ref={dotRef}
        className="absolute h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_2px_rgba(34,211,238,0.6)]"
        style={{ left: 0, top: 0 }}
      />
    </div>
  );
}
