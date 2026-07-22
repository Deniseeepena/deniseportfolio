import { useEffect, useRef } from "react";

// Normalized cursor position in [-1, 1] on both axes, tracked at the window
// level (not just over the canvas) so the avatar and background both react
// wherever the mouse is on the page. Returned as a ref, not state, so
// consumers can read it inside useFrame/rAF loops without re-rendering.
export default function usePointer() {
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    function handleMove(e) {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    }
    window.addEventListener("pointermove", handleMove);
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  return pointer;
}
