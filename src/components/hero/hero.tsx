"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Github, GraduationCap, Linkedin, Mail, Twitter } from "lucide-react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { BookCall } from "@/components/booking/book-call";
import { DEFAULT_LOCALE, localePath, type Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { Sculpture } from "./sculpture";
import ParticleNetwork from "@/components/particle-network";

gsap.registerPlugin(useGSAP);

const socials = [
  { name: "GitHub", href: "https://github.com/Thewhey-Brian", icon: Github },
  { name: "Twitter", href: "https://x.com/BrianXinyu", icon: Twitter },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/xinyu-guo-5408/", icon: Linkedin },
  { name: "Google Scholar", href: "https://scholar.google.com/citations?user=F8JBdfEAAAAJ&hl=en", icon: GraduationCap },
  { name: "Email", href: "mailto:xyguo1202@gmail.com", icon: Mail },
];

export function Hero({ locale = DEFAULT_LOCALE }: { locale?: Locale }) {
  const { hero: t } = getMessages(locale);
  const root = useRef<HTMLElement>(null);
  const caption = useRef<HTMLSpanElement>(null);
  const zh = locale === "zh";
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({ defaults: { ease: "expo.out" } })
        .from("[data-word]", { clipPath: "inset(0 100% 0 0)", stagger: .35, duration: .46, ease: "steps(8)" })
        .from("[data-detail]", { y: 10, opacity: 0, stagger: .08, duration: .85 }, .18);
    }, root);
    return () => media.revert();
  }, { scope: root });

  return (
    <section ref={root} className="relative isolate overflow-hidden">
      <ParticleNetwork className="-z-20 [mask-image:linear-gradient(to_bottom,transparent,#0007_25%,#0007_75%,transparent)]" />
      <div className="relative mx-auto grid min-h-[calc(100svh-4rem)] max-w-6xl content-center px-5 py-7 sm:px-6 md:grid-cols-2 md:pt-10 md:pb-12">
        <div>
          <p data-detail className="mb-4 text-base font-medium tracking-tight text-signal md:mb-6 md:text-lg">{zh ? "从研究到应用" : "From research to application"}</p>
          <h1 aria-label={t.name} className="flex flex-wrap gap-x-[.21em] text-[min(16vw,6.8rem)] leading-[.96] tracking-[-.045em] md:flex-col md:text-[min(12vw,18svh,10rem)]">
            {t.name.split(" ").map(word => (
              <span key={word} aria-hidden="true" className="-mb-[.13em] overflow-clip">
                <span data-word className="block w-fit bg-gradient-to-br from-foreground via-foreground to-signal bg-clip-text pr-[.06em] pb-[.23em] text-transparent [clip-path:inset(0)]">{word}</span>
              </span>
            ))}
          </h1>
          <p data-detail className="mt-3 h-7 font-mono text-sm text-muted-foreground sm:text-base md:mt-5">
            <span className="sr-only">{t.roles.join(zh ? "、" : ", ")}</span>
            <span ref={caption} aria-hidden="true">{t.roles[0]}</span>
            <span aria-hidden="true" className="ml-1 inline-block h-[1em] w-px bg-signal align-middle motion-safe:animate-pulse" />
          </p>
        </div>
        <Sculpture caption={caption} roles={t.roles} zh={zh} />
        <div className="md:col-start-1">
          <p data-detail className="mt-2 max-w-[28rem] text-base leading-relaxed text-pretty text-muted-foreground md:mt-4 lg:text-lg">
            {zh ? "我研究 AI 如何读懂基因组，也开发帮助人们练习网球和创作影像的应用。" : "I study how AI reads genomes and build apps for tennis coaching and photography."}
          </p>
          <div data-detail className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold md:mt-7 md:gap-x-6">
            <a href="#work" className="inline-flex items-center gap-2 rounded-md bg-foreground px-4 py-3.5 text-background transition-colors hover:bg-signal">
              {zh ? "精选作品" : "Selected work"}<ArrowDown size={16} />
            </a>
            <Link href={localePath("/about", locale)} className="inline-flex items-center gap-1 py-3 hover:text-signal">
              {zh ? "关于我" : "About me"}<ArrowUpRight size={16} />
            </Link>
          </div>
          <div data-detail className="mt-3 flex flex-wrap items-center gap-x-1 text-muted-foreground sm:gap-x-4 md:mt-5">
            <BookCall className="py-3 text-sm hover:text-foreground">{zh ? t.ctaBook : <><span className="sm:hidden">Book a call</span><span className="hidden sm:inline">{t.ctaBook}</span></>}</BookCall>
            <div className="flex items-center">
              {socials.map(({ name, href, icon: Icon }) => (
                <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={name} className="p-2.5 hover:text-signal"><Icon size={17} /></a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
