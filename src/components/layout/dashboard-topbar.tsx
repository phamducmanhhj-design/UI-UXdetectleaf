"use client";

import Link from "next/link";
import { Menu, Rocket, UserCircle2 } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getPlanLabel } from "@/lib/utils";
import { useSessionStore } from "@/store/session-store";

const titleMap: Record<string, { title: string; description: string }> = {
  "/dashboard": {
    title: "Bang dieu khien tong quan",
    description: "Xem nhanh hoat dong gan day, lich su anh va goi dich vu hien tai.",
  },
  "/dashboard/diagnosis": {
    title: "Kiem tra anh la cay",
    description:
      "Tai anh hoac chup anh de he thong kiem tra xem day co dung la la cay hay khong.",
  },
  "/dashboard/chat": {
    title: "Chat tu van",
    description: "Tro chuyen voi AI hoac mo kenh chuyen gia nong nghiep khi can ho tro sau hon.",
  },
  "/dashboard/history": {
    title: "Lich su kiem tra anh",
    description: "Xem lai nhung anh la ban da luu theo thoi gian.",
  },
  "/dashboard/pricing": {
    title: "Goi dich vu",
    description: "So sanh cac goi de chon trai nghiem phu hop voi nhu cau cua ban.",
  },
  "/dashboard/profile": {
    title: "Ho so nguoi dung",
    description: "Quan ly thong tin tai khoan va goi ban dang su dung.",
  },
  "/dashboard/crop-plans": {
    title: "Ke hoach trong cay",
    description: "Theo doi ke hoach cham cay theo dia diem, thoi tiet va tien do thuc hien.",
  },
};

export function DashboardTopbar({
  onOpenUpgrade,
  onOpenMobileNav,
}: {
  onOpenUpgrade: () => void;
  onOpenMobileNav: () => void;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, logout } = useSessionStore();

  const pageMeta =
    titleMap[pathname] ??
    (pathname.startsWith("/dashboard/results")
      ? {
          title: "Ket qua kiem tra anh",
          description: "Xem lai anh da kiem tra va nhung goi y tiep theo.",
        }
      : pathname.startsWith("/dashboard/crop-plans/")
        ? {
            title: "Chi tiet ke hoach trong cay",
            description: "Mo tung buoc can lam, xem lich va cap nhat tien do cham cay.",
          }
        : titleMap["/dashboard"]);

  return (
    <div className="sticky top-0 z-30 border-b border-white/10 bg-[#10231c]/80 px-4 py-4 backdrop-blur-xl sm:px-6 lg:px-10">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex items-start gap-3">
          <Button variant="outline" size="sm" className="mt-1 lg:hidden" onClick={onOpenMobileNav}>
            <Menu size={16} />
          </Button>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-100/60">
              Leafiq workspace
            </p>
            <h1 className="mt-2 font-display text-2xl font-semibold text-white">{pageMeta.title}</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-emerald-50/75">
              {pageMeta.description}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 xl:justify-end">
          <Badge variant="dark">Goi {getPlanLabel(user?.currentPlan ?? "free")}</Badge>
          <Button variant="secondary" size="sm" className="px-4" onClick={onOpenUpgrade}>
            <Rocket size={15} />
            Nang cap
          </Button>
          <Link
            href="/dashboard/pricing"
            className="inline-flex h-10 items-center justify-center rounded-full border border-white/10 px-4 text-sm font-medium text-white/90 transition hover:bg-white/10"
          >
            Xem goi
          </Link>
          <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-3 py-2">
            <div className="flex items-center gap-2">
              <UserCircle2 size={20} className="text-emerald-100/70" />
              <div>
                <p className="text-sm font-semibold text-white">{user?.name ?? "Leafiq User"}</p>
                <p className="text-xs text-emerald-50/60">{user?.email ?? "demo@leafiq.vn"}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                logout();
                router.push("/login");
              }}
              className="rounded-full border border-white/10 px-3 py-1.5 text-xs font-semibold text-white/70 transition hover:bg-white/10 hover:text-white"
            >
              Dang xuat
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
