"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export default function Contact() {
  return (
    <section id="contato" className="section text-center">
      <div className="shell">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl"
        >
          <span className="eyebrow justify-center">Contato</span>
          <h2 className="font-display mt-6 text-4xl leading-[1.05] text-[var(--color-paper)] sm:text-5xl">
            Vamos conversar sobre seu projeto?
          </h2>
          <p className="mt-5 text-[var(--color-muted)]">
            Escolha o contato mais conveniente e fale direto com nosso time.
          </p>
        </motion.div>

        <div className="mx-auto mt-14 grid max-w-3xl gap-5 sm:grid-cols-2">
          {siteConfig.contacts.map((contact, i) => (
            <motion.a
              key={contact.name}
              href={contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="panel group flex flex-col items-center gap-3 p-10"
            >
              <span className="grid h-14 w-14 place-items-center rounded-full border border-[var(--color-line)] text-[var(--color-accent)] transition-colors group-hover:border-[var(--color-accent)] group-hover:bg-[var(--color-accent)] group-hover:text-[var(--color-ink)]">
                <MessageCircle size={24} />
              </span>
              <h3 className="font-display mt-2 text-2xl tracking-wide text-[var(--color-paper)]">
                {contact.name}
              </h3>
              <span className="font-mono text-xs uppercase tracking-[0.15em] text-[var(--color-accent)]">
                {contact.role}
              </span>
              <p className="text-[var(--color-muted)]">{contact.phoneDisplay}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
