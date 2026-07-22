import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Intro from "./components/Intro.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import FloatingOrbs from "./components/FloatingOrbs.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import usePointer from "./hooks/usePointer.js";

export default function App() {
  const pointer = usePointer();
  const [entered, setEntered] = useState(false);

  // A refresh should always land back on the hero, not wherever the
  // browser last had you scrolled to (or a leftover #section hash from a
  // nav click) — both of those override the natural top-of-page load.
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    window.scrollTo(0, 0);
  }, []);

  // Lock scrolling behind the intro until it's dismissed.
  useEffect(() => {
    document.body.style.overflow = entered ? "" : "hidden";
  }, [entered]);

  return (
    <AnimatePresence mode="wait">
      {!entered ? (
        <Intro key="intro" onEnter={() => setEntered(true)} />
      ) : (
        <motion.div
          key="site"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <FloatingOrbs pointer={pointer} />
          <Navbar />
          <Hero pointer={pointer} />
          <About />
          <Skills />
          <Contact />
          <Footer />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
