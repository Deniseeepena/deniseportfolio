import { useRef } from "react";

// Lightweight tilt-toward-cursor effect for glass cards. Returns a ref plus
// mouse handlers — no external dependency, just a small rotateX/Y transform.
export default function useTilt(intensity = 8) {
  const ref = useRef();

  function onMouseMove(e) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateX = (0.5 - py) * intensity;
    const rotateY = (px - 0.5) * intensity;
    el.style.transform = `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
  }

  function onMouseLeave() {
    if (ref.current) ref.current.style.transform = "";
  }

  return { ref, onMouseMove, onMouseLeave };
}
