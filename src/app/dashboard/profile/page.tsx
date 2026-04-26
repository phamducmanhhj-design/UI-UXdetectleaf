"use client";

import { useMemo, useState } from "react";
import Image from "next/image";

import { PricingCard } from "@/components/pricing/pricing-card";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { pricingPlans } from "@/data/mock/plans";
import { useSessionStore } from "@/store/session-store";

export default function DashboardProfilePage() {
  const { user, updateProfileLocal, setPlan } = useSessionStore();
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");

  const currentPlan = useMemo(
    () => pricingPlans.find((plan) => plan.id === user?.currentPlan),
    [user?.currentPlan],
  );

  return (
    <div className="space-y-6">
      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <Card className="rounded-[34px] border-white/10 bg-white/5 text-white">
          <div className="flex items-start gap-4">
            <div className="overflow-hidden rounded-[28px] border border-white/10 bg-white/10">
              <Image
                src={user?.avatar ?? "/avatars/user-demo.svg"}
                alt={user?.name ?? "Leafiq User"}
                width={140}
                height={140}
                className="h-[120px] w-[120px]"
              />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-100/60">
                Hồ sơ người dùng
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold">
                {user?.name ?? "Leafiq User"}
              </h2>
              <p className="mt-2 text-sm text-emerald-50/75">{user?.email}</p>
              <div className="mt-5 rounded-[24px] border border-white/10 bg-white/5 px-4 py-4 text-sm leading-7 text-emerald-50/75">
                Gói hiện tại:{" "}
                <span className="font-semibold text-lime-200">{currentPlan?.name ?? "Free"}</span>
                <br />
                Bạn có thể cập nhật tên hiển thị và email ngay tại đây.
              </div>
            </div>
          </div>
        </Card>

        <Card className="rounded-[34px] border-white/70 bg-white/90">
          <div className="grid gap-5 md:grid-cols-2">
            <Input label="Tên người dùng" value={name} onChange={(e) => setName(e.target.value)} />
            <Input label="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="mt-5 flex gap-3">
            <Button
              onClick={() => {
                updateProfileLocal({ name, email });
              }}
            >
              Lưu thay đổi
            </Button>
          </div>
        </Card>
      </div>

      <Card className="rounded-[34px] border-white/10 bg-white/5 text-white">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-100/60">
              Gói dịch vụ
            </p>
            <h3 className="mt-2 font-display text-3xl font-semibold">Chọn gói phù hợp với bạn</h3>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-emerald-50/75">
              Mỗi gói phù hợp với một mức sử dụng khác nhau. Bạn có thể nâng cấp bất cứ lúc nào.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2 2xl:grid-cols-3">
          {pricingPlans.map((plan) => (
            <PricingCard
              key={plan.id}
              plan={plan}
              currentPlan={user?.currentPlan}
              onSelect={(planId) => setPlan(planId)}
            />
          ))}
        </div>
      </Card>
    </div>
  );
}
