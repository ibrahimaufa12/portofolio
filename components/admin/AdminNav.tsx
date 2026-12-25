"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, FolderKanban, LayoutDashboard } from "lucide-react";

import { cn } from "@/lib/utils";

const ITEMS = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/admin/projects", label: "Work & Case Studies", icon: FolderKanban, exact: false },
  { href: "/admin/blog", label: "Blog", icon: FileText, exact: false },
];

export function AdminNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Admin sections" className="flex flex-wrap items-center gap-1.5">
      {ITEMS.map((item) => {
        const active = item.exact
          ? pathname === item.href
          : pathname === item.href || pathname.startsWith(`${item.href}/`);
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "inline-flex items-center gap-2 rounded-full px-4 py-2 text-[0.8125rem] font-semibold transition-colors duration-200",
              active
                ? "bg-ink text-paper"
                : "border border-line bg-surface text-muted hover:border-ink/20 hover:text-ink",
            )}
          >
            <Icon aria-hidden="true" className="size-3.5" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
