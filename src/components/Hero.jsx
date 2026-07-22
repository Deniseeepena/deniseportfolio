import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { motion } from "framer-motion";
import AvatarScene from "./AvatarScene.jsx";
import AvatarChatBubble from "./AvatarChatBubble.jsx";
import ErrorBoundary from "./ErrorBoundary.jsx";
import useMagnetic from "../hooks/useMagnetic.js";
import useTypewriter from "../hooks/useTypewriter.js";
import { useLanguage } from "../context/LanguageContext.jsx";

function MagneticLink({ className, children, ...props }) {
  const magnetic = useMagnetic(0.3);
  return (
    <a ref={magnetic.ref} className={className} onMouseMove={magnetic.onMouseMove} onMouseLeave={magnetic.onMouseLeave} {...props}>
      {children}
    </a>
  );
}

const ease = [0.16, 1, 0.3, 1];

export default function Hero({ pointer }) {
  const { t } = useLanguage();
  const typedTagline = useTypewriter(t.hero.tagline, { speed: 60, delay: 900 });

  return (
    <header id="top" className="hero">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-glow hero-glow-1" aria-hidden="true" />
      <div className="hero-glow hero-glow-2" aria-hidden="true" />
      <div className="hero-glow hero-glow-3" aria-hidden="true" />

      <div className="container hero-inner">
        <motion.div
          className="hero-bg-text hero-bg-text-left"
          aria-hidden="true"
          initial={{ x: -130, y: "-50%", opacity: 0 }}
          animate={{ x: 0, y: "-50%", opacity: 1 }}
          transition={{ duration: 1.6, delay: 0.2, ease }}
        >
          <span>Front-End</span>
          <span>Developer</span>
        </motion.div>
        <motion.div
          className="hero-bg-text hero-bg-text-right"
          aria-hidden="true"
          initial={{ x: 130, y: "-50%", opacity: 0 }}
          animate={{ x: 0, y: "-50%", opacity: 1 }}
          transition={{ duration: 1.6, delay: 0.2, ease }}
        >
          <span>Back-End</span>
          <span>Developer</span>
        </motion.div>

        <motion.h1
          className="hero-name"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease }}
        >
          {t.hero.heading}
        </motion.h1>

        <motion.p
          className="hero-tagline"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
        >
          <span aria-hidden="true">
            {typedTagline}
            <span className="hero-tagline-cursor" />
          </span>
          <span className="visually-hidden">{t.hero.tagline}</span>
        </motion.p>

        <motion.div
          className="hero-avatar-wrap"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3, ease }}
        >
          <ErrorBoundary>
            <Canvas shadows dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
              <Suspense fallback={null}>
                <AvatarScene pointer={pointer} />
              </Suspense>
            </Canvas>
          </ErrorBoundary>
          <AvatarChatBubble />
        </motion.div>

        <motion.div
          className="hero-cta"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease }}
        >
          <MagneticLink href="#about" className="btn btn-primary">
            {t.hero.aboutBtn}
          </MagneticLink>
          <MagneticLink
            href="https://github.com/Deniseeepena"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
          >
            {t.hero.githubBtn}
          </MagneticLink>
        </motion.div>
      </div>

      <a href="#about" className="scroll-indicator" aria-label="Scroll down">
        <span />
      </a>
    </header>
  );
}
