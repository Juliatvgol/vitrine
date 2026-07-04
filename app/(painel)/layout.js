"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import Sidebar from "@/components/Sidebar";
import MobileNav from "@/components/MobileNav";

export default function PainelLayout({ children }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) router.replace("/login");
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg">
        <p className="font-body text-muted text-sm">Carregando…</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-bg">
      <Sidebar />
      <main className="flex-1 pb-20 md:pb-0 min-w-0">{children}</main>
      <MobileNav />
    </div>
  );
}
