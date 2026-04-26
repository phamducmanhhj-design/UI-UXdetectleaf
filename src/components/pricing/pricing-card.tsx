"use client";

import { Check } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { PricingPlan } from "@/types";

export function PricingCard({
  plan,
  currentPlan,
  onSelect,
  dark = false,
}: {
  plan: PricingPlan;
  currentPlan?: string;
  onSelect?: (planId: PricingPlan["id"]) => void;
  dark?: boolean;
}) {
  const isEmphasized = Boolean(plan.highlight || dark);

  return (
    <Card
      glow={plan.highlight}
      className={cn(
        "relative flex h-full flex-col overflow-hidden rounded-[32px] p-5 lg:p-6",
        dark
          ? "border-white/10 bg-white/5 text-white"
          : "border-white/75 bg-white/90 text-ink",
        plan.highlight &&
          !dark &&
          "bg-gradient-to-br from-[#0f221a] via-[#153524] to-[#10231c] text-white",
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(232,252,162,0.14),transparent_26%),radial-gradient(circle_at_bottom_left,rgba(120,212,157,0.12),transparent_24%)]" />

      <div className="relative flex flex-1 flex-col">
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <p
              className={cn(
                "text-xs font-semibold uppercase tracking-[0.28em]",
                plan.highlight
                  ? "text-lime-200/80"
                  : dark
                    ? "text-emerald-100/70"
                    : "text-brand-700",
              )}
            >
              {plan.name}
            </p>

            {plan.badge ? (
              <Badge
                variant={plan.highlight ? "warning" : dark ? "locked" : "brand"}
                className="max-w-full whitespace-normal leading-5"
              >
                {plan.badge}
              </Badge>
            ) : null}
          </div>

          <div>
            <h3
              className={cn(
                "max-w-full break-words font-display text-[1.75rem] font-semibold tracking-tight sm:text-[2rem]",
                isEmphasized ? "text-white" : "text-ink",
              )}
            >
              {plan.price}
            </h3>
            <p
              className={cn(
                "mt-3 text-sm leading-7",
                isEmphasized ? "text-emerald-50/80" : "text-slate-600",
              )}
            >
              {plan.description}
            </p>
          </div>
        </div>

        <div className="mt-5 h-px w-full bg-gradient-to-r from-emerald-200/70 via-emerald-100/30 to-transparent" />

        <div className="mt-5 space-y-3">
          {plan.features.map((feature) => (
            <div
              key={feature}
              className={cn(
                "flex items-start gap-3 rounded-[20px] px-3 py-3",
                isEmphasized ? "bg-white/5" : "bg-emerald-50/60",
              )}
            >
              <span
                className={cn(
                  "mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full",
                  isEmphasized ? "bg-white/10 text-lime-200" : "bg-brand-100 text-brand-700",
                )}
              >
                <Check size={14} />
              </span>
              <p
                className={cn(
                  "text-sm leading-7",
                  isEmphasized ? "text-emerald-50/85" : "text-slate-700",
                )}
              >
                {feature}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-1">
          <Button
            variant={plan.highlight ? "secondary" : dark ? "outline" : "primary"}
            size="md"
            className="w-full"
            onClick={() => onSelect?.(plan.id)}
          >
            {currentPlan === plan.id ? "Gói hiện tại" : plan.cta}
          </Button>
        </div>
      </div>
    </Card>
  );
}
