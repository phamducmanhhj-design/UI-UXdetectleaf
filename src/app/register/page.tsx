"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, UserRoundPlus } from "lucide-react";
import { useRouter } from "next/navigation";

import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useSessionStore } from "@/store/session-store";

export default function RegisterPage() {
  const router = useRouter();
  const { register, isAuthenticated, status, error, clearError } = useSessionStore();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [localError, setLocalError] = useState<string | null>(null);

  useEffect(() => {
    if (isAuthenticated) router.replace("/dashboard");
  }, [isAuthenticated, router]);

  async function handleRegister() {
    setLocalError(null);
    if (!email.trim()) {
      setLocalError("Vui long nhap email.");
      return;
    }
    if (password.length < 8) {
      setLocalError("Mat khau phai co it nhat 8 ky tu.");
      return;
    }
    if (password !== confirmPassword) {
      setLocalError("Mat khau xac nhan khong khop.");
      return;
    }
    await register({ email, password });
    router.push("/dashboard");
  }

  return (
    <main className="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto grid min-h-[calc(100vh-3rem)] max-w-6xl items-start gap-6 lg:grid-cols-[1fr_0.9fr]">
        <Card className="relative overflow-hidden rounded-[40px] border-emerald-100/70 bg-white/90 p-8 shadow-soft">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(135,224,167,0.28),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(236,248,180,0.36),transparent_28%)]" />
          <div className="relative flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Logo />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-700">
                  Tao tai khoan
                </p>
                <h1 className="mt-1 font-display text-3xl font-semibold text-ink">
                  Bat dau voi Leafiq
                </h1>
              </div>
            </div>

            <Link
              href="/login"
              className="rounded-full border border-emerald-200 bg-white/70 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-white"
            >
              Da co tai khoan
            </Link>
          </div>

          <div className="relative mt-8 space-y-5">
            <Input
              label="Email"
              type="email"
              value={email}
              onChange={(e) => {
                clearError();
                setLocalError(null);
                setEmail(e.target.value);
              }}
              placeholder="vd: nongdan@leafiq.vn"
            />
            <Input
              label="Mat khau"
              type="password"
              value={password}
              onChange={(e) => {
                clearError();
                setLocalError(null);
                setPassword(e.target.value);
              }}
              placeholder="Toi thieu 8 ky tu"
            />
            <Input
              label="Xac nhan mat khau"
              type="password"
              value={confirmPassword}
              onChange={(e) => {
                clearError();
                setLocalError(null);
                setConfirmPassword(e.target.value);
              }}
              placeholder="Nhap lai mat khau"
            />
          </div>

          {localError || error ? (
            <div className="relative mt-6 rounded-[24px] border border-amber-200 bg-amber-50 px-5 py-4 text-sm leading-7 text-amber-950">
              {localError || error}
            </div>
          ) : null}

          <div className="relative mt-8 flex flex-wrap items-center gap-3">
            <Button size="lg" loading={status === "loading"} onClick={handleRegister}>
              <UserRoundPlus size={18} />
              Tao tai khoan
              <ArrowRight size={18} />
            </Button>

            <Link
              href="/"
              className="inline-flex h-12 items-center justify-center rounded-full border border-emerald-200 px-6 text-sm font-medium text-slate-700 transition hover:bg-emerald-50"
            >
              Ve trang chu
            </Link>
          </div>
        </Card>

        <Card className="rounded-[40px] border-white/70 bg-[#10231c] p-8 text-white shadow-float">
          <div className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-100/70">
            Tai khoan nguoi dung
          </div>
          <h2 className="mt-4 font-display text-3xl font-semibold">
            Chi can email va mat khau de bat dau.
          </h2>
          <p className="mt-4 text-sm leading-7 text-emerald-50/80">
            He thong se tu tao danh tinh noi bo, luu settings mac dinh va gan lich su chuan doan
            vao tai khoan cua ban ngay sau khi dang ky.
          </p>

          <div className="mt-6 space-y-3">
            {[
              "Moi tai khoan co bo settings rieng.",
              "Lich su chuan doan va chat duoc gan theo email dang ky.",
              "Ban co the nang cap goi dich vu sau khi dang nhap.",
            ].map((item) => (
              <div
                key={item}
                className="rounded-[24px] border border-white/10 bg-white/5 px-4 py-4 text-sm leading-7 text-emerald-50/75"
              >
                {item}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </main>
  );
}
