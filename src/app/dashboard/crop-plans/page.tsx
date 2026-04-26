"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { CalendarRange, Plus, TriangleAlert } from "lucide-react";

import { CropPlanListCard } from "@/components/crop-plans/crop-plan-list-card";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { fetchCropPlans, fetchReminders } from "@/lib/crop-plans-client";
import { useSessionStore } from "@/store/session-store";
import type { CropPlan, ReminderItem } from "@/types";

export default function CropPlansPage() {
  const { accessToken } = useSessionStore();
  const [plans, setPlans] = useState<CropPlan[]>([]);
  const [reminders, setReminders] = useState<ReminderItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!accessToken) return;
    void (async () => {
      try {
        setLoading(true);
        const [planData, reminderData] = await Promise.all([
          fetchCropPlans(accessToken),
          fetchReminders(accessToken, "today"),
        ]);
        setPlans(planData);
        setReminders(reminderData);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Khong tai duoc danh sach ke hoach.");
      } finally {
        setLoading(false);
      }
    })();
  }, [accessToken]);

  const activePlans = useMemo(
    () => plans.filter((plan) => ["active", "needs_review", "paused"].includes(plan.status)),
    [plans],
  );

  return (
    <div className="space-y-6">
      <Card className="rounded-[32px] border-emerald-100/70 bg-gradient-to-br from-white via-[#f5fceb] to-emerald-50 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700/65">
              Crop planner
            </p>
            <h1 className="mt-3 font-display text-3xl font-semibold text-slate-950 sm:text-4xl">
              Ke hoach trong cay cua ban
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base">
              Xem cac vu trong dang chay, viec can lam hom nay va mo nhanh timeline cham cay theo dia diem.
            </p>
          </div>
          <Link href="/dashboard/crop-plans/new">
            <Button>
              <Plus size={16} />
              Tao ke hoach moi
            </Button>
          </Link>
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="rounded-[28px] border-emerald-100/70 bg-white/90">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-700/65">Ke hoach dang theo doi</p>
          <p className="mt-4 font-display text-4xl font-semibold text-slate-950">{activePlans.length}</p>
          <p className="mt-2 text-sm leading-7 text-slate-600">So vu trong dang duoc theo doi trong he thong.</p>
        </Card>
        <Card className="rounded-[28px] border-emerald-100/70 bg-white/90">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-700/65">Nhac viec hom nay</p>
          <p className="mt-4 font-display text-4xl font-semibold text-slate-950">{reminders.length}</p>
          <p className="mt-2 text-sm leading-7 text-slate-600">Tong so thong bao can xem trong ngay.</p>
        </Card>
        <Card className="rounded-[28px] border-emerald-100/70 bg-white/90">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-700/65">Can xem lai</p>
          <p className="mt-4 font-display text-4xl font-semibold text-slate-950">
            {plans.filter((plan) => plan.status === "needs_review").length}
          </p>
          <p className="mt-2 text-sm leading-7 text-slate-600">Ke hoach bi anh huong boi thoi tiet va can dieu chinh.</p>
        </Card>
      </div>

      {error ? (
        <Card className="rounded-[28px] border-rose-100 bg-rose-50/80 text-sm leading-7 text-rose-700">
          {error}
        </Card>
      ) : null}

      {loading ? (
        <div className="space-y-4">
          <Skeleton className="h-48 rounded-[30px] bg-white/70" />
          <Skeleton className="h-48 rounded-[30px] bg-white/70" />
        </div>
      ) : null}

      {!loading && !plans.length ? (
        <Card className="rounded-[30px] border-emerald-100/70 bg-white/90 p-10 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <CalendarRange size={22} />
          </div>
          <h2 className="mt-5 font-display text-3xl font-semibold text-slate-950">Ban chua tao ke hoach nao</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600">
            Bat dau voi mot ke hoach ca chua theo dia diem, he thong se tach tung buoc va tao thong bao cho ban.
          </p>
          <div className="mt-6">
            <Link href="/dashboard/crop-plans/new">
              <Button>Tao ke hoach dau tien</Button>
            </Link>
          </div>
        </Card>
      ) : null}

      {!loading && plans.length ? (
        <div className="space-y-4">
          {plans.map((plan) => (
            <CropPlanListCard key={plan.id} plan={plan} />
          ))}
        </div>
      ) : null}

      {reminders.length ? (
        <Card className="rounded-[30px] border-amber-100 bg-amber-50/80">
          <div className="flex items-start gap-3">
            <span className="rounded-full bg-white p-3 text-amber-700 shadow-soft">
              <TriangleAlert size={18} />
            </span>
            <div>
              <h3 className="font-display text-2xl font-semibold text-slate-950">Can lam trong hom nay</h3>
              <p className="mt-2 text-sm leading-7 text-slate-700">
                {reminders[0].title}: {reminders[0].body}
              </p>
            </div>
          </div>
        </Card>
      ) : null}
    </div>
  );
}

