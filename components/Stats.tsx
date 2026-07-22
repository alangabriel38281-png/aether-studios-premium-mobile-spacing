"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

const STATS = [
  { value: 100, suffix: "+", label: "Projetos entregues" },
  { value: 50, suffix: "+", label: "Empresas atendidas" },
  { value: 5, suffix: "M+", label: "Visualizações geradas" },
  { value: 98, suffix: "%", label: "Satisfação dos clientes" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { duration: 1600, bounce: 0 });
  const display = useTransform(spring, (v) => Math.floor(v).toString());

  useEffect(() => {
    if (inView) motionValue.set(value);
  }, [inView, value, motionValue]);

  return (
    <span className="font-display text-5xl text-[var(--color-paper)] sm:text-6xl">
      <motion.span ref={ref}>{display}</motion.span>
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="section-divider">
      <div className="shell grid grid-cols-2 gap-y-12 py-16 md:grid-cols-4 md:py-20">
        {STATS.map((stat) => (
          <div key={stat.label} className="text-center">
            <Counter value={stat.value} suffix={stat.suffix} />
            <p className="mt-3 font-mono text-xs uppercase tracking-[0.18em] text-[var(--color-muted)]">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
