import { useEffect, useRef } from "react";

export default function ParticleBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = canvas.parentElement;
    const context = canvas.getContext("2d");
    if (!context) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const linkRangeSquared = 106 ** 2;
    const particles = Array.from({ length: 105 }, () => ({
      x: Math.random(),
      y: Math.random(),
      screenX: 0,
      screenY: 0,
      depth: .35 + Math.random() * .65,
      vx: (Math.random() - .5) * .04,
      vy: (Math.random() - .5) * .04,
    }));
    const links = new Uint8Array(particles.length * (particles.length - 1));
    const pointer = { x: 0, y: 0 };
    let pointerEvent = null;
    let particleCount = particles.length;
    let linkCount = 0;
    let framesUntilRelink = 0;
    let width = 0;
    let height = 0;
    let visible = true;
    let frame = 0;
    let previousTime = 0;
    let scrollIdleTimer = 0;

    function updateLinks() {
      linkCount = 0;
      for (let i = 0; i < particleCount; i++) {
        const point = particles[i];
        for (let j = i + 1; j < particleCount; j++) {
          const neighbor = particles[j];
          const dx = point.screenX - neighbor.screenX;
          const dy = point.screenY - neighbor.screenY;
          if (dx * dx + dy * dy > linkRangeSquared) continue;
          links[linkCount++] = i;
          links[linkCount++] = j;
        }
      }
    }

    function draw(elapsed = 0) {
      if (pointerEvent) {
        const bounds = hero.getBoundingClientRect();
        pointer.x = ((pointerEvent.clientX - bounds.left) / bounds.width - .5) * 40;
        pointer.y = ((pointerEvent.clientY - bounds.top) / bounds.height - .5) * 28;
        pointerEvent = null;
      }

      context.clearRect(0, 0, width, height);
      for (let i = 0; i < particleCount; i++) {
        const particle = particles[i];
        particle.x = (particle.x + particle.vx * elapsed + 1) % 1;
        particle.y = (particle.y + particle.vy * elapsed + 1) % 1;
        particle.screenX = particle.x * width + pointer.x * particle.depth;
        particle.screenY = particle.y * height + pointer.y * particle.depth;
      }

      if (framesUntilRelink === 0) {
        updateLinks();
        framesUntilRelink = 2;
      } else {
        framesUntilRelink--;
      }

      context.strokeStyle = "rgba(34, 211, 238, .15)";
      context.beginPath();
      for (let i = 0; i < linkCount; i += 2) {
        const point = particles[links[i]];
        const neighbor = particles[links[i + 1]];
        const dx = point.screenX - neighbor.screenX;
        const dy = point.screenY - neighbor.screenY;
        if (dx * dx + dy * dy > linkRangeSquared) continue;
        context.moveTo(point.screenX, point.screenY);
        context.lineTo(neighbor.screenX, neighbor.screenY);
      }
      context.stroke();

      context.fillStyle = "rgba(167, 139, 250, .85)";
      context.beginPath();
      for (let i = 0; i < particleCount; i++) {
        const { screenX, screenY, depth } = particles[i];
        const radius = .7 + depth;
        context.moveTo(screenX + radius, screenY);
        context.arc(screenX, screenY, radius, 0, 2 * Math.PI);
      }
      context.fill();
    }

    function tick(time) {
      draw(previousTime ? Math.min((time - previousTime) / 1000, .05) : 0);
      previousTime = time;
      frame = requestAnimationFrame(tick);
    }

    function syncAnimation() {
      cancelAnimationFrame(frame);
      previousTime = 0;
      if (motion.matches) {
        pointerEvent = null;
        pointer.x = 0;
        pointer.y = 0;
        framesUntilRelink = 0;
        draw();
      } else if (visible && !document.hidden && !scrollIdleTimer) {
        frame = requestAnimationFrame(tick);
      }
    }

    function pauseWhileScrolling() {
      if (!visible || motion.matches) return;

      if (scrollIdleTimer) {
        window.clearTimeout(scrollIdleTimer);
      } else {
        cancelAnimationFrame(frame);
      }

      scrollIdleTimer = window.setTimeout(() => {
        scrollIdleTimer = 0;
        syncAnimation();
      }, 140);
    }

    function resize() {
      width = hero.clientWidth;
      height = hero.clientHeight;
      particleCount = width < 760 ? 56 : particles.length;
      framesUntilRelink = 0;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const pixelWidth = Math.round(width * ratio);
      const pixelHeight = Math.round(height * ratio);
      if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
      if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
    }

    function move(event) {
      if (motion.matches || event.pointerType === "touch") return;
      pointerEvent = event;
    }

    const sizeObserver = new ResizeObserver(resize);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncAnimation();
    });
    sizeObserver.observe(hero);
    visibilityObserver.observe(hero);
    resize();
    hero.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", pauseWhileScrolling, { passive: true });
    document.addEventListener("visibilitychange", syncAnimation);
    motion.addEventListener("change", syncAnimation);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(scrollIdleTimer);
      sizeObserver.disconnect();
      visibilityObserver.disconnect();
      hero.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", pauseWhileScrolling);
      document.removeEventListener("visibilitychange", syncAnimation);
      motion.removeEventListener("change", syncAnimation);
    };
  }, []);

  return <canvas ref={canvasRef} className="about-particles" aria-hidden="true" />;
}
