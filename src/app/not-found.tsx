"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  const pathname = usePathname();
  const locale = pathname.split("/")[1];
  const isAr = locale === "ar";

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-4">
      <div aria-hidden className="tech-grid absolute inset-0 opacity-60" />
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 size-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/[0.06] blur-[120px]"
      />

      <div className="relative text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          <span className="text-primary">{"//"}</span> system.error
        </p>
        <h1 className="text-outline mt-4 font-mono text-[7rem] font-bold leading-none tracking-tighter md:text-[12rem]">
          404
        </h1>
        <p className="mt-4 text-lg font-medium">
          {isAr ? "الصفحة غير موجودة" : "Page not found"}
        </p>
        <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          signal_lost · route_not_resolved
        </p>
        <Link
          href={`/${locale || "en"}`}
          className="group mt-8 inline-flex h-10 items-center justify-center gap-2 rounded-full bg-primary px-6 font-mono text-[10px] uppercase tracking-[0.16em] text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <ArrowLeft className={`h-3.5 w-3.5 ${isAr ? "rotate-180" : ""}`} />
          {isAr ? "العودة للرئيسية" : "Back to Home"}
        </Link>
      </div>
    </div>
  );
}
