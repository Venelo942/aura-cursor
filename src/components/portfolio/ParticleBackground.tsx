import { useEffect, useRef } from "react";

const ParticleBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let w = 0, h = 0;

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const PARTICLE_COUNT = 50;
    const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random() * (w || 1920),
      y: Math.random() * (h || 1080),
      vx: (Math.random() - 0.5) * 0.2,
      vy: (Math.random() - 0.5) * 0.15,
      r: Math.random() * 1.5 + 0.4,
      alpha: Math.random() * 0.25 + 0.03,
      pulse: Math.random() * Math.PI * 2,
      pulseSpeed: Math.random() * 0.008 + 0.003,
    }));

    const draw = () => {
      timeRef.current += 0.004;
      ctx.clearRect(0, 0, w, h);

      // Slow-moving gradient orbs
      const gx1 = w * 0.3 + Math.sin(timeRef.current * 0.7) * w * 0.15;
      const gy1 = h * 0.4 + Math.cos(timeRef.current * 0.5) * h * 0.15;
      const grad1 = ctx.createRadialGradient(gx1, gy1, 0, gx1, gy1, w * 0.4);
      grad1.addColorStop(0, "hsla(43, 72%, 55%, 0.025)");
      grad1.addColorStop(1, "transparent");
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, w, h);

      const gx2 = w * 0.7 + Math.cos(timeRef.current * 0.6) * w * 0.12;
      const gy2 = h * 0.6 + Math.sin(timeRef.current * 0.4) * h * 0.18;
      const grad2 = ctx.createRadialGradient(gx2, gy2, 0, gx2, gy2, w * 0.35);
      grad2.addColorStop(0, "hsla(43, 50%, 40%, 0.02)");
      grad2.addColorStop(1, "transparent");
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, w, h);

      // Particles with breathing alpha
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.pulse += p.pulseSpeed;
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10;
        if (p.y > h + 10) p.y = -10;

        const breathe = 0.6 + 0.4 * Math.sin(p.pulse);
        const a = p.alpha * breathe;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(43, 72%, 55%, ${a})`;
        ctx.fill();
      }

      // Faint connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = dx * dx + dy * dy;
          if (dist < 14400) { // 120px squared
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `hsla(43, 72%, 55%, ${0.03 * (1 - Math.sqrt(dist) / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ opacity: 0.7 }}
    />
  );
};

export default ParticleBackground;
