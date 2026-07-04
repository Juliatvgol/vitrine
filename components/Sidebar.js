"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";
import { useAuth } from "@/context/AuthContext";

const links = [
  { href: "/dashboard", label: "Painel", icon: IconGrid },
  { href: "/vendas", label: "Vendas", icon: IconTag },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user } = useAuth();

  async function handleLogout() {
    await supabase.auth.signOut();
    router.replace("/login");
  }

  const lojaNome = user?.user_metadata?.loja_nome || "Minha Loja";

  return (
    <aside className="hidden md:flex md:w-60 shrink-0 flex-col bg-primary text-white">
      <div className="px-6 py-7">
        <span className="font-display italic text-xl">Vitrine</span>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {links.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                active
                  ? "bg-white text-primary-dark shadow-soft"
                  : "text-white/80 hover:bg-white/10"
              }`}
            >
              <Icon />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="px-3 pb-6 pt-4 border-t border-white/15 mx-3">
        <p className="text-xs text-white/60 mb-2 truncate">{lojaNome}</p>
        <p className="text-xs text-white/45 mb-3 truncate">{user?.email}</p>
        <button
          onClick={handleLogout}
          className="text-xs font-medium text-white/80 hover:text-white transition"
        >
          Sair da conta
        </button>
      </div>
    </aside>
  );
}

function IconGrid() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </svg>
  );
}

function IconTag() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M20.59 13.41 11 3.83 3.83 11l9.58 9.59a2 2 0 0 0 2.83 0l4.35-4.35a2 2 0 0 0 0-2.83Z" />
      <circle cx="8.5" cy="8.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
