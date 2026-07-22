import { useEffect, useRef } from "react";

// Purely decorative background layer. The three gradient orbs combine a
// slow continuous drift (time-based, independent of the cursor) with the
// existing cursor-parallax offset, so the background feels alive even when
// the mouse is still. A fourth layer — a soft glow that laggily chases the
// raw cursor position — adds a subtle "spotlight follows you" touch.
export default function FloatingOrbs({ pointer }) {
  const orb1 = useRef();
  const orb2 = useRef();
  const orb3 = useRef();
  const spotlightRef = useRef();
  const spot = useRef({ x: -9999, y: -9999 });
  const spotTarget = useRef({ x: -9999, y: -9999 });
  const activated = useRef(false);

  useEffect(() => {
    function handleMove(e) {
      spotTarget.current.x = e.clientX;
      spotTarget.current.y = e.clientY;
      if (!activated.current) {
        activated.current = true;
        spotlightRef.current?.classList.add("active");
      }
    }
    window.addEventListener("pointermove", handleMove);

    let raf;
    function tick() {
      const t = performance.now() / 1000;
      const { x, y } = pointer.current;

      const d1x = Math.sin(t * 0.15) * 18;
      const d1y = Math.cos(t * 0.12) * 14;
      if (orb1.current) orb1.current.style.transform = `translate(${x * 26 + d1x}px, ${y * 18 + d1y}px)`;

      const d2x = Math.sin(t * 0.11 + 2) * 20;
      const d2y = Math.cos(t * 0.17 + 2) * 16;
      if (orb2.current) orb2.current.style.transform = `translate(${x * -22 + d2x}px, ${y * -16 + d2y}px)`;

      const d3x = Math.sin(t * 0.13 + 4) * 24;
      const d3y = Math.cos(t * 0.1 + 4) * 20;
      if (orb3.current) orb3.current.style.transform = `translate(${x * 34 + d3x}px, ${y * -22 + d3y}px)`;

      spot.current.x += (spotTarget.current.x - spot.current.x) * 0.06;
      spot.current.y += (spotTarget.current.y - spot.current.y) * 0.06;
      if (spotlightRef.current) {
        spotlightRef.current.style.transform = `translate(${spot.current.x}px, ${spot.current.y}px)`;
      }

      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      cancelAnimationFrame(raf);
    };
  }, [pointer]);

  return (
    <div className="orb-field" aria-hidden="true">
      <div className="orb orb-1" ref={orb1} />
      <div className="orb orb-2" ref={orb2} />
      <div className="orb orb-3" ref={orb3} />
      <div className="cursor-spotlight" ref={spotlightRef} />
    </div>
  );
}
