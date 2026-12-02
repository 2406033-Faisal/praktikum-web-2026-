"use client";

import React, { useRef, useState } from "react";
import { cn } from "@/lib/utils";

type GlowCardProps = {
  children: React.ReactNode;
  className?: string;
};

export function GlowCard({ children, className }: GlowCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        "relative h-full rounded-xl p-[1px] overflow-hidden group transition-transform duration-300 hover:-translate-y-1.5",
        className
      )}
    >
      {/* 1. Efek Garis Bingkai (Border) Menyala Mengikuti Kursor */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(280px circle at ${position.x}px ${position.y}px, rgba(56, 189, 248, 0.9), transparent 70%)`,
        }}
      />

      {/* 2. Efek Sorotan Cahaya di Permukaan Kartu */}
      <div
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(320px circle at ${position.x}px ${position.y}px, rgba(56, 189, 248, 0.25), transparent 75%)`,
        }}
      />

      {/* Konten Kartu */}
      <div className="relative h-full rounded-[11px] bg-slate-950/90">
        {children}
      </div>
    </div>
  );
}