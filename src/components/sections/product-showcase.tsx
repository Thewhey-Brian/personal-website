"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { RevealLines } from "@/components/motion/reveal";

const covers: Record<string, [string, string, string, string]> = {
  rallyai: ["RallyAI", "promo-poster.jpg", "On-device tennis coaching", "设备端 AI 网球教练"],
  doover: ["Doover", "look-midnight-neon.webp", "A photo studio for iPhone", "口袋里的影像工作室"],
  hotedit: ["hotedit", "shot-chart.jpg", "Edit AI-generated reports in the browser", "在浏览器里编辑 AI 报告"],
};

export function ProductShowcase({ items, zh = false }: {
  items: { href: string; title: string }[];
  zh?: boolean;
}) {
  const [active, setActive] = useState(0);
  const selected = items.filter(({ href }) => href !== "/projects/ruguo");
  if (!selected.length) return null;
  return (
    <div className="mt-20">
      <div className="mb-8 flex items-end justify-between gap-3">
        <RevealLines lines={[zh ? "精选产品" : "Selected products"]} trigger="scroll" className="text-3xl md:text-5xl" />
        <Link className="link-wipe shrink-0 text-sm text-muted-foreground" href={zh ? "/zh/projects" : "/projects"}>{zh ? "全部项目" : "All projects"} ↗</Link>
      </div>
      <ul className="relative grid gap-9 md:min-h-[24rem] md:content-center md:gap-0 md:pl-[56%]">
        {selected.map(({ href, title }, i) => {
          const [name, image, en, cn] = covers[href.split("/").pop()!] ?? [title];
          return (
            <li key={href}>
              <Link href={href} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}
                className="group block md:border-b md:border-border md:py-5">
                <div className={`mb-4 grid aspect-[16/10] place-items-center overflow-hidden rounded-xl bg-signal-soft md:absolute md:inset-y-0 md:left-0 md:my-auto md:w-[51%] md:transition-opacity md:duration-500 ${active === i ? "md:z-10" : "md:pointer-events-none md:opacity-0"}`}>
                  {image ? <Image src={`${href}/${image}`} alt="" width={900} height={560} sizes="(min-width: 768px) 540px, 92vw"
                    className={`size-full min-h-0 object-cover motion-safe:transition-transform motion-safe:duration-1000 ${active === i ? "" : "md:scale-110"}`} /> : name}
                </div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className={`text-2xl tracking-tight transition-colors ${i === active ? "md:text-signal" : ""}`}>{name}</h3>
                  <ArrowUpRight className="size-5 text-muted-foreground motion-safe:transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
                <p className="mt-1.5 text-sm text-muted-foreground">{zh ? cn : en}</p>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
