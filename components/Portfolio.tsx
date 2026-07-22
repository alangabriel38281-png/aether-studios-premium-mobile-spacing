"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const PROJECTS = [
  {
    src: "/images/aerial-sports-complex.jpg",
    category: "Filmagem Aérea · Esporte",
    title: "Complexo esportivo ao entardecer",
    span: "md:col-span-7",
  },
  {
    src: "/images/aerial-urban-avenue.jpg",
    category: "Filmagem Aérea · Institucional",
    title: "Avenida e área urbana",
    span: "md:col-span-5",
  },
  {
    src: "/images/aerial-countryside.jpg",
    category: "Filmagem Aérea · Paisagem",
    title: "Área rural e curso d'água",
    span: "md:col-span-12",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="section">
      <div className="shell">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <span className="eyebrow">Portfólio</span>
            <h2 className="font-display mt-6 text-4xl leading-[1.05] text-[var(--color-paper)] sm:text-5xl">
              Imagens que já sobrevoaram Feira de Santana.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[var(--color-muted)]">
            Uma seleção de capturas aéreas reais de projetos da Aether
            Studios — cada frame planejado antes da decolagem.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-5 md:grid-cols-12">
          {PROJECTS.map((project, i) => (
            <motion.a
              key={project.title}
              href="#contato"
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className={`viewfinder group relative block aspect-[4/3] overflow-hidden rounded-md border border-[var(--color-line)] md:aspect-[16/10] ${project.span}`}
            >
              <Image
                src={project.src}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, 60vw"
                className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[var(--color-ink)] via-[var(--color-ink)]/10 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                <div>
                  <span className="font-mono text-[0.65rem] uppercase tracking-[0.25em] text-[var(--color-accent)]">
                    {project.category}
                  </span>
                  <h3 className="font-display mt-2 text-xl tracking-wide text-[var(--color-paper)] sm:text-2xl">
                    {project.title}
                  </h3>
                </div>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[var(--color-line)] text-[var(--color-paper)] transition-all duration-300 group-hover:border-[var(--color-accent)] group-hover:bg-[var(--color-accent)] group-hover:text-[var(--color-ink)]">
                  <ArrowUpRight size={17} />
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
