import { useEffect, useRef } from "react";

export default function Snow() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const flakes = Array.from({ length: 220 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 1.4 + Math.random() * 3.6,
      s: 0.45 + Math.random() * 1.15,
      a: 0.55 + Math.random() * 0.45,
    }));
    let frame = 0;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      flakes.forEach((flake) => {
        flake.y += (flake.s / canvas.height) * 10;
        flake.x += Math.sin(flake.y * 14) * 0.0012;
        if (flake.y > 1.05) {
          flake.y = -0.05;
          flake.x = Math.random();
        }
        ctx.beginPath();
        ctx.fillStyle = `rgba(255,255,255,${flake.a})`;
        ctx.shadowColor = "rgba(255, 230, 160, 0.35)";
        ctx.shadowBlur = 5;
        ctx.arc(flake.x * canvas.width, flake.y * canvas.height, flake.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });
      frame = requestAnimationFrame(tick);
    }

    resize();
    window.addEventListener("resize", resize);
    tick();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas id="snow" ref={canvasRef} aria-hidden="true" />;
}
