import { siteConfig } from "@/lib/site-config";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--color-line)] py-10">
      <div className="shell flex flex-col items-center gap-4 text-center md:flex-row md:justify-between md:text-left">
        <span className="font-display tracking-[0.14em] text-[var(--color-paper)]">
          Aether<span className="text-[var(--color-accent)]">.</span>Studios
        </span>
        <p className="font-mono text-xs uppercase tracking-[0.15em] text-[var(--color-muted)]">
          © {year} {siteConfig.name} — {siteConfig.location}
        </p>
      </div>
    </footer>
  );
}
