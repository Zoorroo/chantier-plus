import type { ReactNode } from "react";
import type { Photo, Profile } from "../lib/domain/types";

const tones = {
  ok: "bg-[#ECFDF3] text-[#027A48]",
  wa: "bg-[#FFFAEB] text-[#B54708]",
  ko: "bg-[#FEF3F2] text-[#B42318]",
  in: "bg-[#EEF4FF] text-[#3538CD]",
  muted: "bg-[#F2F4F7] text-[#475467]",
};

export function StatusPill({ tone, children }: { tone: keyof typeof tones; children: ReactNode }) {
  return <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ${tones[tone]}`}>{children}</span>;
}

export function KpiCard({ label, value, detail, alert = false }: { label: string; value: string; detail: string; alert?: boolean }) {
  return (
    <section className="rounded-xl border border-line bg-white px-[18px] py-[18px]">
      <p className="text-[13px] text-muted">{label}</p>
      <p className={`mt-1.5 font-display text-2xl font-semibold leading-none md:text-[30px] ${alert ? "text-danger" : "text-ink"}`}>
        {value}
      </p>
      <p className="mt-2 text-xs text-muted">{detail}</p>
    </section>
  );
}

export function ProgressMeter({ value }: { value: number }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className="inline-block h-1.5 w-[120px] overflow-hidden rounded-full bg-[#EEF0F4] align-middle">
        <span className="block h-full rounded-full bg-brand" style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
      </span>
      <span>{value} %</span>
    </span>
  );
}

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  user,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
  user?: Profile;
  children?: ReactNode;
}) {
  return (
    <header className="mb-5 flex flex-wrap items-start justify-between gap-3">
      <div className="min-w-0">
        {eyebrow ? <p className="text-[11px] tracking-wide text-muted">{eyebrow}</p> : null}
        <h1 className="font-display text-[22px] font-semibold leading-tight text-ink md:text-[26px]">{title}</h1>
        {subtitle ? <p className="mt-1 text-[11px] tracking-wide text-muted">{subtitle}</p> : null}
      </div>
      <div className="flex flex-wrap items-center gap-2.5">
        {children}
        {user ? (
          <span
            className="grid h-[34px] w-[34px] place-items-center rounded-full text-xs font-bold text-ink"
            style={{ background: user.avatarColor }}
            aria-hidden
          >
            {user.initials}
          </span>
        ) : null}
      </div>
    </header>
  );
}

export function Shot({ photo }: { photo: Photo }) {
  if (photo.src) {
    return (
      // User uploads are data URLs in demo mode and signed Storage URLs otherwise.
      // eslint-disable-next-line @next/next/no-img-element
      <img src={photo.src} alt={photo.caption} className="shot shot-photo h-full w-full object-cover" />
    );
  }
  return (
    <div className={`shot shot-${photo.palette}`}>
      <span>{photo.caption}</span>
    </div>
  );
}

export function DemoRibbon() {
  return (
    <p className="pointer-events-none fixed bottom-20 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2.5 rounded-full bg-ink py-1.5 pr-3.5 pl-1.5 text-xs text-white shadow-lg md:bottom-4">
      <strong className="rounded-full bg-[#F79009] px-2 py-1 text-[10px] tracking-wide text-ink uppercase">Projet démo</strong>
      <span className="hidden sm:inline">Entreprise fictive · application Next.js + Supabase par Wayno</span>
      <span className="sm:hidden">Client fictif · par Wayno</span>
    </p>
  );
}

export function btn(variant: "primary" | "ghost" = "primary"): string {
  const base = "inline-flex items-center justify-center rounded-lg px-3.5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:opacity-60";
  return variant === "primary" ? `${base} bg-brand text-white hover:bg-[#2449c4]` : `${base} border border-line bg-white text-ink hover:bg-[#F8F9FB]`;
}
