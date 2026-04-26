"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";

import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { brand } from "@/constants/brand";
import { useSessionStore } from "@/store/session-store";

export default function LoginPage() {
  const router = useRouter();
  const { login, loginLocalFallback, isAuthenticated, status, error, clearError } =
    useSessionStore();

  const [email, setEmail] = useState("demo@leafiq.vn");
  const [password, setPassword] = useState("Demo@12345");

  useEffect(() => {
    if (!isAuthenticated) return;
    if (typeof window !== "undefined") {
      window.location.replace("/dashboard");
      return;
    }
    router.replace("/dashboard");
  }, [isAuthenticated, router]);

  const [nextPath, setNextPath] = useState("/dashboard");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const candidate = new URLSearchParams(window.location.search).get("next");
    if (candidate && candidate.startsWith("/dashboard")) {
      setNextPath(candidate);
    }
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      await login({ email, password });
      if (typeof window !== "undefined") {
        window.location.assign(nextPath);
        return;
      }
      router.push(nextPath);
    } catch (err) {
      const message = err instanceof Error ? err.message : "";
      const shouldFallback =
        message.includes("Khong the ket noi backend") ||
        message.includes("qua lau") ||
        message.includes("Failed to fetch");

      if (shouldFallback) {
        loginLocalFallback({ email });
        if (typeof window !== "undefined") {
          window.location.assign(nextPath);
          return;
        }
        router.push(nextPath);
      }
    }
  }

  return (
    <main className="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto grid min-h-[calc(100vh-3rem)] max-w-7xl gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <Card className="relative overflow-hidden rounded-[40px] border-white/70 bg-[#10231c] p-8 text-white shadow-float">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(135,224,167,0.18),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(236,248,180,0.12),transparent_28%)]" />
          <div className="relative flex h-full flex-col">
            <div className="flex items-center justify-between gap-4">
              <Logo dark />
              <Link
                href="/"
                className="rounded-full border border-white/10 px-4 py-2 text-sm font-medium text-white/80 transition hover:bg-white/10 hover:text-white"
              >
                Ve trang chu
              </Link>
            </div>

            <div className="mt-12 max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-100/70">
                Dang nhap
              </p>
              <h1 className="mt-6 font-display text-5xl font-semibold leading-tight">
                Mo workspace Leafiq de luu chuan doan va tiep tuc quy trinh.
              </h1>
              <p className="mt-5 text-base leading-8 text-emerald-50/75">
                {brand.slogan} Chi can email va mat khau de vao he thong, luu lich su va su dung
                chat Light RAG.
              </p>
            </div>

            <div className="mt-8 rounded-[32px] border border-white/10 bg-white/5 p-5">
              <Image
                src="/illustrations/hero-dashboard.svg"
                alt="Minh hoa dashboard Leafiq"
                width={900}
                height={680}
                className="w-full rounded-[24px]"
              />
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                "Dang nhap that bang JWT tu backend Django.",
                "Moi chuan doan duoc luu theo tai khoan.",
                "Tuong thich san voi PostgreSQL va Supabase.",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-[24px] bg-white/5 px-4 py-4 text-sm leading-7 text-emerald-50/75"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Card className="rounded-[40px] border-white/70 bg-white/90 p-6 shadow-soft sm:p-8">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-emerald-100 p-3 text-brand-700">
              <ShieldCheck size={20} />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-700">
                Secure Access
              </p>
              <h2 className="mt-1 font-display text-3xl font-semibold text-ink">
                Dang nhap tai khoan
              </h2>
            </div>
          </div>

          <form className="mt-8" onSubmit={handleSubmit}>
            <div className="space-y-5">
              <Input
                label="Email"
                type="email"
                value={email}
                onChange={(e) => {
                  clearError();
                  setEmail(e.target.value);
                }}
                placeholder="vd: demo@leafiq.vn"
              />
              <Input
                label="Mat khau"
                type="password"
                value={password}
                onChange={(e) => {
                  clearError();
                  setPassword(e.target.value);
                }}
                placeholder="Nhap mat khau"
              />
            </div>

            {error ? (
              <div className="mt-6 rounded-[24px] border border-amber-200 bg-amber-50 px-5 py-4 text-sm leading-7 text-amber-950">
                {error}
              </div>
            ) : null}

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button size="lg" loading={status === "loading"} type="submit">
                Vao dashboard
                <ArrowRight size={18} />
              </Button>

              <Link
                href="/register"
                className="inline-flex h-12 items-center justify-center rounded-full border border-emerald-200 px-6 text-sm font-medium text-slate-700 transition hover:bg-emerald-50"
              >
                Tao tai khoan
              </Link>

              <Link
                href="/dashboard"
                className="inline-flex h-12 items-center justify-center rounded-full border border-slate-200 px-6 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
              >
                Mo dashboard demo
              </Link>
            </div>
          </form>

          <div className="mt-6 text-sm text-slate-600">
            Tai khoan test: <span className="font-semibold">demo@leafiq.vn</span> /
            <span className="font-semibold"> Demo@12345</span>
          </div>
          <div className="mt-3 text-xs leading-6 text-slate-500">
            Neu bam dang nhap ma khong vao duoc, hay kiem tra backend Django dang chay tai
            <span className="font-semibold"> http://127.0.0.1:8000</span>.
          </div>
        </Card>
      </div>
    </main>
  );
}
