"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const [mode, setMode] = useState("login"); // login | signup
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loja, setLoja] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && user) router.replace("/dashboard");
  }, [user, loading, router]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setInfo("");
    setBusy(true);

    if (mode === "login") {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) setError(traduzErro(error.message));
      else router.replace("/dashboard");
    } else {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { loja_nome: loja || "Minha Loja" } },
      });
      if (error) {
        setError(traduzErro(error.message));
      } else {
        setInfo(
          "Conta criada. Se a confirmação por e-mail estiver ativa no Supabase, verifique sua caixa de entrada antes de entrar."
        );
        setMode("login");
      }
    }
    setBusy(false);
  }

  function traduzErro(msg) {
    if (msg.includes("Invalid login credentials")) return "E-mail ou senha incorretos.";
    if (msg.includes("already registered")) return "Este e-mail já está cadastrado.";
    if (msg.includes("Password should be")) return "A senha deve ter pelo menos 6 caracteres.";
    return msg;
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-bg">
      {/* Lado visual */}
      <div className="hidden lg:flex flex-col justify-between p-12 bg-primary text-white relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #fff 1.5px, transparent 1.5px)",
            backgroundSize: "26px 26px",
          }}
        />
        <div className="relative z-10">
          <span className="font-display italic text-2xl tracking-tight">Vitrine</span>
        </div>
        <div className="relative z-10 max-w-md">
          <p className="font-display italic text-4xl leading-[1.15] mb-6">
            Cada peça vendida, cada frasco fechado — tudo no mesmo lugar.
          </p>
          <p className="text-white/75 font-body text-sm leading-relaxed">
            Registre pedidos, controle o que foi gasto, acompanhe o lucro real
            de cada venda de roupa ou perfume, por forma de pagamento e por data.
          </p>
        </div>
        <div className="relative z-10 flex gap-8 text-white/60 text-xs font-mono tracking-wide">
          <span>ROUPAS</span>
          <span>PERFUMES</span>
          <span>FINANÇAS</span>
        </div>
      </div>

      {/* Formulário */}
      <div className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-sm">
          <div className="lg:hidden mb-8 text-center">
            <span className="font-display italic text-2xl text-primary">Vitrine</span>
          </div>

          <h1 className="font-display text-2xl text-ink mb-1">
            {mode === "login" ? "Entrar" : "Criar sua conta"}
          </h1>
          <p className="text-muted text-sm mb-8">
            {mode === "login"
              ? "Acesse o painel de vendas da sua loja."
              : "Leva menos de um minuto."}
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "signup" && (
              <div>
                <label className="block text-xs font-medium text-muted mb-1.5 tracking-wide">
                  NOME DA LOJA
                </label>
                <input
                  type="text"
                  value={loja}
                  onChange={(e) => setLoja(e.target.value)}
                  placeholder="Ex.: Belle Boutique"
                  className="w-full rounded-lg border border-line bg-surface px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
                />
              </div>
            )}
            <div>
              <label className="block text-xs font-medium text-muted mb-1.5 tracking-wide">
                E-MAIL
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="voce@email.com"
                className="w-full rounded-lg border border-line bg-surface px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted mb-1.5 tracking-wide">
                SENHA
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-lg border border-line bg-surface px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
              />
            </div>

            {error && (
              <p className="text-sm text-primary-dark bg-primary-light/60 rounded-md px-3 py-2">
                {error}
              </p>
            )}
            {info && (
              <p className="text-sm text-emerald-700 bg-emerald-50 rounded-md px-3 py-2">
                {info}
              </p>
            )}

            <button
              type="submit"
              disabled={busy}
              className="w-full bg-primary hover:bg-primary-dark text-white font-medium text-sm rounded-lg py-2.5 transition shadow-soft disabled:opacity-60"
            >
              {busy ? "Aguarde…" : mode === "login" ? "Entrar" : "Criar conta"}
            </button>
          </form>

          <p className="text-center text-sm text-muted mt-6">
            {mode === "login" ? "Ainda não tem conta?" : "Já tem uma conta?"}{" "}
            <button
              onClick={() => {
                setMode(mode === "login" ? "signup" : "login");
                setError("");
                setInfo("");
              }}
              className="text-primary font-medium hover:underline"
            >
              {mode === "login" ? "Criar agora" : "Entrar"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
