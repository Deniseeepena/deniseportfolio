import { useRef } from "react";
import { motion } from "framer-motion";

export default function Intro({ onEnter }) {
  // The Spline scene's own toggle switch starts off. Each click flips it —
  // odd clicks turn it on (and schedule the handoff to the real site once
  // its on-animation has had time to play), an even click turning it back
  // off cancels that handoff instead of forcing you through regardless.
  const isOnRef = useRef(false);
  const timeoutRef = useRef(null);

  function handleClick() {
    isOnRef.current = !isOnRef.current;
    if (isOnRef.current) {
      timeoutRef.current = setTimeout(onEnter, 500);
    } else if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }

  return (
    <motion.div
      className="intro-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      onClick={handleClick}
    >
      <spline-viewer url="https://prod.spline.design/N2Tn-O3p9p0Q47UV/scene.splinecode" />
    </motion.div>
  );
}
