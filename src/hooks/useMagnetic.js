import { useRef } from "react";

// Subtle "magnetic" pull toward the cursor while hovering a button, released
// with a spring-back on mouse leave (handled by the element's own CSS
// transition, since we only clear the inline transform here).
export default function useMagnetic(strength = 0.35) {
  const ref = useRef();

  function onMouseMove(e) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    el.style.transform = `translate(${relX * strength}px, ${relY * strength}px)`;
  }

  function onMouseLeave() {
    if (ref.current) ref.current.style.transform = "";
  }

  return { ref, onMouseMove, onMouseLeave };
}
