"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export default function WhatsappButton() {
  return (
    <motion.a
      href={siteConfig.primaryWhatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.2, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-[var(--color-accent)] text-[var(--color-ink)] shadow-[0_10px_40px_-8px_rgba(255,90,31,0.6)] md:bottom-8 md:right-8"
    >
      <span
        className="absolute inset-0 -z-10 rounded-full bg-[var(--color-accent)]"
        style={{ animation: "rec-pulse 2.2s ease-in-out infinite" }}
        aria-hidden="true"
      />
      <MessageCircle size={26} />
    </motion.a>
  );
}
