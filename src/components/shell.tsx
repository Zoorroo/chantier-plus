"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Building2,
  CalendarDays,
  Clock,
  Folder,
  LayoutGrid,
  ListChecks,
  Settings,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { Profile, Role } from "../lib/domain/types";

const items: { href: string; label: string; icon: LucideIcon; roles: Role[]; section?: string }[] = [
  { href: "/", label: "Tableau de bord", icon: LayoutGrid, roles: ["conducteur", "compagnon", "client"] },
  { href: "/chantiers", label: "Chantiers", icon: Building2, roles: ["conducteur", "compagnon", "client"] },
  { href: "/planning", label: "Planning", icon: CalendarDays, roles: ["conducteur", "compagnon", "client"] },
  { href: "/taches", label: "Tâches", icon: ListChecks, roles: ["conducteur", "compagnon", "client"] },
  { href: "/pointage", label: "Pointage", icon: Clock, roles: ["conducteur", "compagnon"] },
  { href: "/documents", label: "Documents", icon: Folder, roles: ["conducteur", "compagnon", "client"] },
  { href: "/compagnons", label: "Compagnons", icon: Users, roles: ["conducteur", "compagnon"], section: "Équipe" },
  { href: "/reglages", label: "Réglages", icon: Settings, roles: ["conducteur", "compagnon", "client"] },
];

function active(pathname: string, href: string): boolean {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function Shell({ user, children }: { user: Profile; children: ReactNode }) {
  const pathname = usePathname();
  const visible = items.filter((item) => item.roles.includes(user.role));
  const mobile = visible.filter((item) => ["/", "/chantiers", "/pointage", "/taches"].includes(item.href));

  return (
    <div className="min-h-screen bg-canvas md:grid md:grid-cols-[240px_minmax(0,1fr)]">
      <aside className="hidden flex-col bg-sidebar px-4 py-[22px] text-[#C9D2E3] md:flex">
        <Link href="/" className="mb-[26px] flex items-center gap-2.5 px-2 font-display text-lg font-bold text-white">
          <span className="grid h-7 w-7 place-items-center rounded-[7px] bg-gradient-to-br from-brand to-[#5B8DEF] text-[15px]">C</span>
          Chantier+
        </Link>
        <nav className="flex flex-1 flex-col gap-1" aria-label="Navigation">
          {visible.map((item) => {
            const Icon = item.icon;
            const on = active(pathname, item.href);
            return (
              <div key={item.href}>
                {item.section ? (
                  <p className="mt-[18px] mb-1.5 px-3 text-[11px] tracking-[0.1em] text-[#7383a3] uppercase">{item.section}</p>
                ) : null}
                <Link
                  href={item.href}
                  className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm ${on ? "bg-nav text-white" : "hover:bg-white/5"}`}
                  aria-current={on ? "page" : undefined}
                >
                  <Icon size={18} strokeWidth={1.75} aria-hidden />
                  {item.label}
                </Link>
              </div>
            );
          })}
        </nav>
        <p className="px-3 pt-6 text-xs text-[#7383a3]">Données de démonstration</p>
      </aside>
      <div className="min-w-0 px-4 py-4 pb-28 md:px-8 md:py-6 md:pb-16">{children}</div>
      <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-line bg-white md:hidden" aria-label="Navigation mobile">
        {mobile.map((item) => {
          const Icon = item.icon;
          const on = active(pathname, item.href);
          return (
            <Link key={item.href} href={item.href} className={`flex flex-col items-center gap-1 py-2 text-[11px] ${on ? "text-brand" : "text-muted"}`}>
              <Icon size={18} strokeWidth={1.75} aria-hidden />
              {item.href === "/" ? "Aujourd’hui" : item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
