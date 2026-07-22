import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import about1 from "../assets/images/about1.jpeg";
import about2 from "../assets/images/about2.jpeg";
import about3 from "../assets/images/about3.jpeg";

const ease = [0.16, 1, 0.3, 1];

const PHOTOS = [
  { src: about1, className: "collage-photo-1", rotate: -4, delay: 0 },
  { src: about2, className: "collage-photo-2", rotate: 5, delay: 0.15 },
  { src: about3, className: "collage-photo-3", rotate: -6, delay: 0.3 },
];

function CollagePhoto({ src, className, rotate, delay, filter }) {
  return (
    <motion.div
      className={`collage-photo-wrap ${className}`}
      initial={{ opacity: 0, y: 40, rotate }}
      whileInView={{ opacity: 1, y: 0, rotate }}
      whileHover={{ scale: 1.04, y: -6, rotate }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, delay, ease }}
    >
      <motion.img src={src} alt="Denise Leigh Peña" className="collage-photo" style={{ filter }} />
    </motion.div>
  );
}

export default function PhotoCollage() {
  const containerRef = useRef(null);
  // Tracks the collage's own progress through the viewport (0 = just
  // entering from the bottom, 1 = reached the upper-middle) and maps it
  // straight to the grayscale amount, so scrolling halfway shows the
  // photos halfway between black-and-white and color — not a snap once a
  // threshold is crossed.
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 95%", "start 35%"],
  });
  const grayscaleAmount = useTransform(scrollYProgress, [0, 1], [100, 0]);
  const filter = useTransform(grayscaleAmount, (v) => `grayscale(${v}%)`);

  return (
    <div className="about-collage" ref={containerRef}>
      <span className="collage-blob collage-blob-1" aria-hidden="true" />
      <span className="collage-blob collage-blob-2" aria-hidden="true" />
      <span className="collage-blob collage-blob-3" aria-hidden="true" />
      <div className="collage-float">
        {PHOTOS.map((p) => (
          <CollagePhoto key={p.className} {...p} filter={filter} />
        ))}
      </div>
    </div>
  );
}
