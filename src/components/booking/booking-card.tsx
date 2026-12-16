import { ArrowUpRight, CalendarClock } from "lucide-react";

import { BookCall } from "./book-call";

/** The contact page's lead option: a 30-minute call booked straight from the site. */
export function BookingCard({ locale = "en" }: { locale?: "en" | "zh" }) {
  const zh = locale === "zh";
  return (
    <BookCall className="group mb-14 flex items-center gap-5 rounded-xl border border-border bg-surface p-6 transition-colors duration-500 hover:border-signal/60 hover:bg-signal-soft sm:p-8">
      <CalendarClock className="h-6 w-6 shrink-0 text-signal" aria-hidden="true" />
      <div className="min-w-0 flex-1">
        <p className="text-xl font-semibold">
          {zh ? "预约 30 分钟通话" : "Book a 30-minute call"}
        </p>
        <p className="mt-1 text-[15px] text-muted-foreground">
          {zh
            ? "请选择方便的时间，日历会按你所在的时区显示。"
            : "Choose a time that works for you. The calendar uses your local time zone."}
        </p>
      </div>
      <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground transition-all duration-500 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal" />
    </BookCall>
  );
}
