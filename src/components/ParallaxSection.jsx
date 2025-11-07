"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";

function useParallax(value, distance) {
  return useTransform(value, [0, 1], [-distance, distance]);
}

function Image({ id }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref });
  const y = useParallax(scrollYProgress, 300);

  return (
    <section className="img-container">
      <div ref={ref}>
        <img src={`/photos/cityscape/${id}.jpg`} alt={`#${id}`} />
      </div>
      <motion.h2
        initial={{ visibility: "hidden" }}
        animate={{ visibility: "visible" }}
        style={{ y }}
      >
        {`#00${id}`}
      </motion.h2>
    </section>
  );
}

export default function ParallaxSection() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div id="parallax-section">
      {[1, 2, 3, 4, 5].map((image) => (
        <Image key={image} id={image} />
      ))}

      <motion.div
        className="progress"
        style={{
          scaleX,
          position: "fixed",
          bottom: 50,
          left: 0,
          right: 0,
          height: 5,
          background: "#8df0cc",
          zIndex: 50,
        }}
      />

      <StyleSheet />
    </div>
  );
}

function StyleSheet() {
  return (
    <style>{`
      html { scroll-snap-type: y mandatory; }
      .img-container { height: 100vh; scroll-snap-align: start; display: flex; justify-content: center; align-items: center; position: relative; }
      .img-container > div { width: 300px; height: 400px; margin: 20px; overflow: hidden; }
      .img-container img { width: 300px; height: 400px; }
      .img-container h2 { color: #8df0cc; margin: 0; font-family: "Azeret Mono", monospace; font-size: 50px; font-weight: 700; letter-spacing: -3px; line-height: 1.2; position: absolute; top: calc(50% - 25px); left: calc(50% + 120px); }
      @media (max-width: 500px) {
        .img-container > div { width: 150px; height: 200px; }
        .img-container img { width: 150px; height: 200px; }
      }
    `}</style>
  );
}
