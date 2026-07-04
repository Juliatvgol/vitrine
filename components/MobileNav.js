"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/dashboard", label: "Painel" },
  { href: "/vendas", label: "Vendas" },
];

export default function MobileNav() {
  const pathname = usePathname();
  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 bg-primary text-white flex z-30 shadow-[0_-8px_20px_-8px_rgba(166,30,77,0.35)]">
      {links.map(({ href, label }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className={`flex-1 text-center py-3 text-xs font-medium ${
              active ? "text-white" : "text-white/60"
            }`}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
