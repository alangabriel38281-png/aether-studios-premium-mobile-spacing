"use client";

import React from "react";
import { useEffect, useState, useCallback, useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

/**
 * Hook that returns a continuously updating timecode string in the format
 * `HH:MM:SS:FF` (frames). It uses `requestAnimationFrame` for smooth
 * updates and cleans up on unmount.
 */
function useTimecode(): string {
  const [timecode, setTimecode] = useState("00:00:00:00");

  const tick = useCallback(() => {
    const start = performance.now();
    const frame = requestAnimationFrame(() => {
      const elapsed = performance.now() - start;
      const totalFrames = Math.floor((elapsed / 1000) * 24); // 24fps
      const frames = totalFrames % 24;
      const totalSeconds = Math.floor(totalFrames / 24);
      const seconds = totalSeconds % 60;
      const totalMinutes = Math.floor(totalSeconds / 60);
      const minutes = totalMinutes % 60;
      const hours = Math.floor(totalMinutes / 60);
      const pad = (n: number) => n.toString().padStart(2, "0");
      setTimecode(`${pad(hours)}:${pad(minutes)}:${pad(seconds)}:${pad(frames)}`);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const cleanup = tick();
    return cleanup;
  }, [tick]);

  return timecode;
}

// Framer Motion variant with optional delay via custom prop.
// TypeScript may complain about the function variant, so we cast to `any`.
const fadeUp: any = {
  hidden: { opacity: 0, y: 28 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] },
  }),
};

/**
 * Video background component. It is absolutely positioned and covers the
 * entire hero section. The `poster` attribute provides a fallback image.
 */
const VideoBackground: React.FC = () => (
  <video
    className="absolute inset-0 h-full w-full object-cover"
    src="/videos/showreel.mp4"
    poster="/images/hero-poster.jpg"
    autoPlay
    muted
    loop
    playsInline
    preload="auto"
    aria-hidden="true"
  />
);

/**
 * Gradient overlay that darkens the video for better text contrast.
 */
const GradientOverlay: React.FC = () => {
  const gradient = useMemo(
    () =>
      "linear-gradient(180deg, rgba(10,9,8,0.55) 0%, rgba(10,9,8,0.35) 35%, rgba(10,9,8,0.92) 92%), linear-gradient(90deg, rgba(10,9,8,0.75) 0%, rgba(10,9,8,0.1) 45%, rgba(10,9,8,0.55) 100%)",
    [],
  );
  return (
    <div
      className="absolute inset-0"
      style={{ background: gradient }}
      aria-hidden="true"
    />
  );
};

/**
 * HUD component that displays the recording status and timecode.
 */
const HUD: React.FC<{ timecode: string }> = ({ timecode }) => (
  <div className="shell absolute left-0 right-0 top-24 z-10 hidden items-center justify-between md:flex">
    <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-paper)]/80">
      <span className="rec-dot" aria-hidden="true" />
      REC
      <span className="text-[var(--color-muted)]">{timecode}</span>
    </div>
    <div className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]">
      4K · 24FPS · {siteConfig.location}
    </div>
  </div>
);

/**
 * CTA buttons container.
 */
const CTAButtons: React.FC = () => (
  <motion.div
    custom={0.34}
    variants={fadeUp}
    className="mt-10 flex flex-col gap-4 sm:flex-row"
  >
    <a
      href={siteConfig.primaryWhatsapp}
      target="_blank"
const BottomDivider: React.FC = () => (
  <div className="shell absolute bottom-8 left-0 right-0 z-10 hidden md:block">
    <div className="flex items-center gap-3 text-[var(--color-muted)]">
      <div className="h-px flex-1 bg-[var(--color-line)]" />
      <span className="font-mono text-[0.65rem] uppercase tracking-[0.3em]">
        Role para explorar
      </span>
    </div>
  </div>
);
          >
            Produzimos vídeos institucionais, filmagens aéreas com drone e
            sites de alta conversão para empresas que querem transmitir
            autoridade em Feira de Santana e região.
          </motion.p>

          {/* CTA Buttons */}
          <CTAButtons />
        </motion.div>
      </div>

      {/* Bottom divider */}
      <BottomDivider />
    </section>
  );
}
