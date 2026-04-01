import { useState, useEffect, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "@/assets/logo.jpg";
import { useSound } from "@/contexts/SoundContext";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
}

const PARTICLE_COUNT = 40;

const IntroAnimation = ({ onComplete }: { onComplete: () => void }) => {
  const [phase, setPhase] = useState<"particles" | "gather" | "logo" | "sweep" | "tagline" | "fadeout" | "done">("particles");
  const { isMuted, playWhoosh, playBassHit, playAmbient, stopAmbient } = useSound();

  const particles = useMemo<Particle[]>(
    () =>
      Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1,
        duration: Math.random() * 8 + 6,
        delay: Math.random() * 3,
        opacity: Math.random() * 0.4 + 0.1,
      })),
    []
  );

  const runSequence = useCallback(() => {
    // Phase timings (ms)
    const timings = {
      particles: 1500,
      gather: 2000,
      logo: 1800,
      sweep: 1500,
      tagline: 3000,
      fadeout: 2000,
    };

    if (!isMuted) playAmbient();

    setTimeout(() => setPhase("gather"), timings.particles);
    setTimeout(() => {
      setPhase("logo");
      if (!isMuted) playWhoosh();
    }, timings.particles + timings.gather);
    setTimeout(() => {
      if (!isMuted) playBassHit();
    }, timings.particles + timings.gather + 800);
    setTimeout(() => setPhase("sweep"), timings.particles + timings.gather + timings.logo);
    setTimeout(() => setPhase("tagline"), timings.particles + timings.gather + timings.logo + timings.sweep);
    setTimeout(() => {
      setPhase("fadeout");
      stopAmbient();
    }, timings.particles + timings.gather + timings.logo + timings.sweep + timings.tagline);
    setTimeout(() => {
      setPhase("done");
      onComplete();
    }, timings.particles + timings.gather + timings.logo + timings.sweep + timings.tagline + timings.fadeout);
  }, [isMuted, playAmbient, playWhoosh, playBassHit, stopAmbient, onComplete]);

  useEffect(() => {
    runSequence();
  }, [runSequence]);

  const taglineWords = ["POWER.", "PRECISION.", "LEGACY."];

  if (phase === "done") return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] flex items-center justify-center"
        style={{ backgroundColor: "hsl(0 0% 2%)" }}
        animate={{ opacity: phase === "fadeout" ? 0 : 1 }}
        transition={{ duration: 2, ease: "easeInOut" }}
      >
        {/* Floating Particles */}
        <div className="absolute inset-0 overflow-hidden">
          {particles.map((p) => (
            <motion.div
              key={p.id}
              className="absolute rounded-full"
              style={{
                width: p.size,
                height: p.size,
                background: `radial-gradient(circle, hsl(var(--gold) / ${p.opacity}), transparent)`,
                left: `${p.x}%`,
                top: `${p.y}%`,
              }}
              animate={
                phase === "gather" || phase === "logo" || phase === "sweep"
                  ? { left: "50%", top: "50%", opacity: 0, scale: 0 }
                  : {
                      y: [0, -30, 0, 20, 0],
                      x: [0, 15, -10, 5, 0],
                      opacity: [p.opacity, p.opacity * 1.5, p.opacity, p.opacity * 0.8, p.opacity],
                    }
              }
              transition={
                phase === "gather" || phase === "logo" || phase === "sweep"
                  ? { duration: 1.8, ease: "easeInOut", delay: Math.random() * 0.5 }
                  : { duration: p.duration, repeat: Infinity, delay: p.delay, ease: "easeInOut" }
              }
            />
          ))}
        </div>

        {/* Logo */}
        <div className="relative flex flex-col items-center gap-8">
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={
              phase === "logo" || phase === "sweep" || phase === "tagline" || phase === "fadeout"
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, scale: 0.7 }
            }
            transition={{ duration: 2, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {/* Glow pulse */}
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{
                background: "radial-gradient(circle, hsl(var(--gold) / 0.2) 0%, transparent 70%)",
                filter: "blur(20px)",
              }}
              animate={
                phase === "logo"
                  ? { scale: [1, 1.6, 1.2], opacity: [0, 0.8, 0.3] }
                  : { scale: 1.2, opacity: 0.3 }
              }
              transition={{ duration: 1.5, ease: "easeOut" }}
            />

            <img
              src={logo}
              alt="TOBAMINE Empire"
              className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover relative z-10"
              style={{
                border: "2px solid hsl(var(--gold) / 0.4)",
                boxShadow: "0 0 30px hsl(var(--gold) / 0.15)",
              }}
            />

            {/* Light sweep */}
            {(phase === "sweep" || phase === "tagline" || phase === "fadeout") && (
              <motion.div
                className="absolute inset-0 z-20 rounded-full overflow-hidden pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <motion.div
                  className="absolute top-0 h-full w-1/3"
                  style={{
                    background: "linear-gradient(90deg, transparent, hsl(var(--gold-light) / 0.4), transparent)",
                  }}
                  initial={{ left: "-33%" }}
                  animate={{ left: "133%" }}
                  transition={{ duration: 1.2, ease: "easeInOut" }}
                />
              </motion.div>
            )}
          </motion.div>

          {/* Brand name */}
          <motion.p
            className="font-display text-lg md:text-2xl tracking-[0.3em] text-gold/90"
            style={{ textShadow: "0 0 20px hsl(var(--gold) / 0.3)" }}
            initial={{ opacity: 0, y: 10 }}
            animate={
              phase === "logo" || phase === "sweep" || phase === "tagline" || phase === "fadeout"
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 10 }
            }
            transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
          >
            TOBAMINE EMPIRE
          </motion.p>

          {/* Tagline */}
          {(phase === "tagline" || phase === "fadeout") && (
            <div className="flex items-center gap-3 md:gap-5 mt-4">
              {taglineWords.map((word, i) => (
                <motion.span
                  key={word}
                  className="font-body text-xs md:text-sm tracking-[0.25em] uppercase text-gold-light/80"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: i * 0.5, ease: "easeOut" }}
                >
                  {word}
                </motion.span>
              ))}
            </div>
          )}
        </div>

        {/* Skip button */}
        <motion.button
          className="absolute bottom-8 font-body text-xs tracking-[0.2em] uppercase text-muted-foreground/40 hover:text-gold/60 transition-colors duration-300 cursor-pointer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          onClick={() => {
            stopAmbient();
            setPhase("done");
            onComplete();
          }}
        >
          Skip
        </motion.button>
      </motion.div>
    </AnimatePresence>
  );
};

export default IntroAnimation;
