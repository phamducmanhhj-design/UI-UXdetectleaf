import Link from "next/link";
import { CalendarRange, CreditCard, History, MessageSquareText, ScanSearch } from "lucide-react";

import { Card } from "@/components/ui/card";

const quickLinks = [
  {
    title: "Kiem tra anh la",
    description: "Tai anh hoac chup anh de kiem tra xem day co dung la la cay hay khong.",
    href: "/dashboard/diagnosis",
    icon: ScanSearch,
  },
  {
    title: "Lap ke hoach trong cay",
    description: "Chon dia diem, tao lich cham cay theo tung buoc va nhan nhac viec dung luc.",
    href: "/dashboard/crop-plans",
    icon: CalendarRange,
  },
  {
    title: "Chat tu van",
    description: "Mo phan chat de hoi AI hoac chuyen gia nong nghiep.",
    href: "/dashboard/chat",
    icon: MessageSquareText,
  },
  {
    title: "Lich su anh",
    description: "Xem lai nhung anh la ban da kiem tra truoc do va mo nhanh ket qua cu.",
    href: "/dashboard/history",
    icon: History,
  },
  {
    title: "Xem goi dich vu",
    description: "So sanh cac goi de chon trai nghiem phu hop hon voi nhu cau.",
    href: "/dashboard/pricing",
    icon: CreditCard,
  },
];

const panelAccents = [
  "from-white via-emerald-50/80 to-emerald-100/70",
  "from-white via-lime-50/85 to-emerald-100/70",
  "from-white via-sky-50/80 to-emerald-50/70",
  "from-white via-lime-50/75 to-emerald-50/70",
  "from-white via-amber-50/70 to-lime-50/80",
];

export function QuickAccessPanel() {
  return (
    <div className="grid gap-4 xl:grid-cols-2">
      {quickLinks.map((item, index) => {
        const Icon = item.icon;

        return (
          <Link key={item.href} href={item.href}>
            <Card className="group relative h-full overflow-hidden rounded-[30px] border-emerald-100/70 transition duration-300 hover:-translate-y-1 hover:shadow-float">
              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${panelAccents[index] ?? panelAccents[0]}`}
              />
              <div className="pointer-events-none absolute bottom-0 right-0 h-28 w-28 rounded-full bg-white/80 blur-2xl" />

              <div className="relative flex items-start gap-4">
                <div className="rounded-2xl bg-[#10231c] p-3 text-emerald-50 shadow-soft transition duration-300 group-hover:scale-105">
                  <Icon size={20} />
                </div>

                <div>
                  <h3 className="font-display text-2xl font-semibold text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
                </div>
              </div>
            </Card>
          </Link>
        );
      })}
    </div>
  );
}
