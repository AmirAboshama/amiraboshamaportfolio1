"use client";

import { useEffect, useRef } from "react";

export default function Particles() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = document.body.scrollHeight;
    }
    resize();

    const dots = Array.from({ length: 200 }, () => {
      const big = Math.random() > 0.5;
      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: big ? Math.random() * 2.2 + 2.4 : Math.random() * 1.6 + 1.2,
        c: big ? "249,115,22" : "255,255,255",
        baseAlpha: big ? 0.8 : 0.22,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        phase: Math.random() * Math.PI * 2,
      };
    });

    function drawStatic() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      dots.forEach((d) => {
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${d.c},${d.baseAlpha})`;
        ctx.fill();
      });
    }

    if (reduceMotion) {
      drawStatic();
      const onResize = () => { resize(); drawStatic(); };
      window.addEventListener("resize", onResize);
      return () => window.removeEventListener("resize", onResize);
    }

    let raf;
    let t = 0;

    function tick() {
      t += 0.035;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      dots.forEach((d) => {
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < -10) d.x = canvas.width + 10;
        if (d.x > canvas.width + 10) d.x = -10;
        if (d.y < -10) d.y = canvas.height + 10;
        if (d.y > canvas.height + 10) d.y = -10;

        const twinkle = 0.55 + 0.45 * Math.sin(t + d.phase);
        const isOrange = d.c === "249,115,22";
        if (isOrange) {
          ctx.shadowColor = "rgba(249,115,22,0.9)";
          ctx.shadowBlur = 10;
        } else {
          ctx.shadowBlur = 0;
        }
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${d.c},${d.baseAlpha * twinkle})`;
        ctx.fill();
      });
      ctx.shadowBlur = 0;
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);

    function onResize() {
      resize();
    }
    window.addEventListener("resize", onResize);
    const settleTimer = setTimeout(onResize, 900);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      clearTimeout(settleTimer);
    };
  }, []);

  return <canvas id="particles" ref={ref} />;
}
