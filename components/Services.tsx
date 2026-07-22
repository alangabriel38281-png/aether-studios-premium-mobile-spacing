"use client";

import { motion } from "framer-motion";
import { Plane, Clapperboard, Wand2, Globe } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Service = {
  tag: string;
  icon: LucideIcon;
  title: string;
  text: string;
};

const SERVICES: Service[] = [
  {
    tag: "01",
    icon: Plane,
    title: "Filmagem com Drone",
    text: "Captação aérea cinematográfica para empresas, imóveis, eventos e campanhas — com pilotos certificados.",
  },
  {
    tag: "02",
    icon: Clapperboard,
    title: "Produção Audiovisual",
    text: "Vídeos institucionais, comerciais e conteúdos de alto padrão, roteirizados para gerar autoridade.",
  },
  {
    tag: "03",
    icon: Wand2,
    title: "Edição Premium",
    text: "Motion graphics, color grading e storytelling cinematográfico na pós-produção.",
  },
  {
    tag: "04",
    icon: Globe,
    title: "Criação de Sites",
    text: "Sites modernos, rápidos e focados em credibilidade, autoridade e conversão de clientes.",
  },
];

export default function Services() {
  return (
    <section id="servicos" className="section">
      <div className="shell">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl"
        >
          <span className="eyebrow">O que fazemos</span>
          <h2 className="font-display mt-6 text-4xl leading-[1.05] text-[var(--color-paper)] sm:text-5xl">
            Da captação à entrega, cada etapa pensada para o resultado.
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                whileHover={{ y: -8 }}
                className="panel group flex flex-col gap-6 p-7"
              >
                <div className="flex items-start justify-between">
                  <div className="grid h-12 w-12 place-items-center rounded-full border border-[var(--color-line)] text-[var(--color-accent)] transition-colors group-hover:border-[var(--color-accent)]">
                    <Icon size={22} />
                  </div>
                  <span className="font-mono text-xs text-[var(--color-muted)]">
                    {service.tag}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-xl tracking-wide text-[var(--color-paper)]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
                    {service.text}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
