"use client";

import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type SparklesProps = {
  className?: string;
  particleColor?: string;
  particleDensity?: number;
  minSize?: number;
  maxSize?: number;
  speed?: number;
};

type Particle = {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  fadeDir: number;
  isTrail?: boolean;
};

export function SparklesCore({
  className,
  particleColor = "#38bdf8",
  particleDensity = 70,
  minSize = 0.8,
  maxSize = 2.2,
  speed = 0.4,
}: SparklesProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = {
      x: -9999,
      y: -9999,
      active: false,
    };

    const particles: Particle[] = Array.from({ length: particleDensity }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * (maxSize - minSize) + minSize,
      speedX: (Math.random() - 0.5) * speed,
      speedY: (Math.random() - 0.5) * speed - 0.15,
      opacity: Math.random() * 0.7 + 0.2,
      fadeDir: Math.random() > 0.5 ? 1 : -1,
    }));

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;

      // Tambahkan 2 partikel jejak cahaya setiap mouse bergerak
      for (let i = 0; i < 2; i++) {
        particles.push({
          x: e.clientX + (Math.random() - 0.5) * 14,
          y: e.clientY + (Math.random() - 0.5) * 14,
          size: Math.random() * 2 + 1,
          speedX: (Math.random() - 0.5) * 1.2,
          speedY: (Math.random() - 0.5) * 1.2,
          opacity: 0.9,
          fadeDir: -1,
          isTrail: true,
        });
      }
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];

        if (p.isTrail) {
          // Partikel jejak kursor memudar dan menyusut perlahan
          p.x += p.speedX;
          p.y += p.speedY;
          p.opacity -= 0.025;
          p.size *= 0.97;

          if (p.opacity <= 0.02) {
            particles.splice(i, 1);
            continue;
          }
        } else {
          // Partikel latar belakang bergerak & tertarik halus ke arah kursor
          p.x += p.speedX;
          p.y += p.speedY;
          p.opacity += 0.008 * p.fadeDir;

          if (p.opacity >= 0.95 || p.opacity <= 0.15) {
            p.fadeDir *= -1;
          }

          if (mouse.active) {
            const dx = mouse.x - p.x;
            const dy = mouse.y - p.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const maxRadius = 160;

            if (dist < maxRadius && dist > 1) {
              const force = (maxRadius - dist) / maxRadius;
              p.x += (dx / dist) * force * 1.6;
              p.y += (dy / dist) * force * 1.6;

              // Garis penghubung tipis antar partikel yang dekat dengan kursor
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(mouse.x, mouse.y);
              ctx.strokeStyle = particleColor;
              ctx.globalAlpha = force * 0.25;
              ctx.lineWidth = 0.8;
              ctx.stroke();
            }
          }

          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = particleColor;
        ctx.globalAlpha = Math.max(0, Math.min(1, p.opacity));
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [particleColor, particleDensity, minSize, maxSize, speed]);

  return (
    <canvas
      ref={canvasRef}
      className={cn("pointer-events-none block w-full h-full", className)}
    />
  );
}