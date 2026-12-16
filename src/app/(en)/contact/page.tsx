import {
  ArrowUpRight,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Twitter,
} from "lucide-react";
import Link from "next/link";
import { Metadata } from "next";

import { ogMeta } from "@/lib/og";
import { getMessages } from "@/i18n/messages";

import { Reveal } from "@/components/motion/reveal";
import { PageHeading } from "@/components/sections/page-heading";
import { BookingCard } from "@/components/booking/booking-card";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Xinyu Guo for collaborations, opportunities, or discussions about computational biology and AI projects.",
  alternates: {
    canonical: "https://www.xinyuguo.com/contact",
    languages: {
      en: "https://www.xinyuguo.com/contact",
      "zh-CN": "https://www.xinyuguo.com/zh/contact",
      "x-default": "https://www.xinyuguo.com/contact",
    },
  },
  openGraph: { images: ogMeta({ title: "Get in touch", kicker: "Contact", sub: "Research collaborations · AI labs · biotech · investors" }).images },
  twitter: ogMeta({ title: "Get in touch", kicker: "Contact", sub: "Research collaborations · AI labs · biotech · investors" }).twitter,
};

const { contact, about } = getMessages("en");
const CHANNELS = [
  {
    label: "Email",
    value: "xyguo1202@gmail.com",
    href: "mailto:xyguo1202@gmail.com",
    icon: Mail,
    note: contact.emailNote,
  },
  {
    label: "GitHub",
    value: "Thewhey-Brian",
    href: "https://github.com/Thewhey-Brian",
    icon: Github,
    note: contact.githubNote,
  },
  {
    label: "LinkedIn",
    value: "xinyu-guo-5408",
    href: "https://www.linkedin.com/in/xinyu-guo-5408/",
    icon: Linkedin,
    note: contact.linkedinNote,
  },
  {
    label: "Google Scholar",
    value: "Xinyu Guo",
    href: "https://scholar.google.com/citations?user=F8JBdfEAAAAJ&hl=en",
    icon: GraduationCap,
    note: "Papers and citations",
  },
  {
    label: "Twitter",
    value: "@BrianXinyu",
    href: "https://x.com/BrianXinyu",
    icon: Twitter,
    note: contact.twitterNote,
  },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 pb-24 pt-6 sm:px-6 md:pt-14">
      <PageHeading title="Get in touch" />

      {/* A directory, not a grid of cards. Every row shows the actual address,
            so it can be copied without a round-trip through a button. */}
      <Reveal className="mb-14 mt-6 max-w-2xl">
        <p className="text-lg leading-[1.6] text-pretty text-muted-foreground sm:text-xl">
          {contact.subtitle}
        </p>
      </Reveal>

      <Reveal>
        <BookingCard />
      </Reveal>

      <Reveal>
        <span className="label-mono">{contact.channels}</span>
      </Reveal>

      <ul className="mt-6 border-t border-border">
        {CHANNELS.map((channel) => (
          <li key={channel.label}>
            <Link
              href={channel.href}
              target={channel.href.startsWith("http") ? "_blank" : undefined}
              rel={channel.href.startsWith("http") ? "noreferrer" : undefined}
              className="group flex items-center gap-5 border-b border-border py-6 transition-colors duration-500 hover:bg-signal-soft"
            >
              <channel.icon className="h-5 w-5 shrink-0 text-muted-foreground transition-colors duration-300 group-hover:text-signal" />

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline gap-x-3">
                  <span className="text-lg font-semibold transition-transform duration-500 ease-out group-hover:translate-x-1">
                    {channel.label}
                  </span>
                  <span className="truncate font-mono text-sm text-muted-foreground">
                    {channel.value}
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {channel.note}
                </p>
              </div>

              <ArrowUpRight className="h-5 w-5 shrink-0 -translate-x-1 translate-y-1 text-muted-foreground opacity-0 transition-all duration-500 ease-out group-hover:translate-x-0 group-hover:translate-y-0 group-hover:text-signal group-hover:opacity-100" />
            </Link>
          </li>
        ))}
      </ul>

      <Reveal className="mt-16">
        <div className="rounded-xl border border-border bg-surface p-8">
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.13em] text-muted-foreground">
            <MapPin className="h-3.5 w-3.5" />
            {about.location}
          </p>
          <p className="mt-4 max-w-xl text-lg leading-relaxed">
            If you’re writing for the first time, a few lines about what you’re working on are plenty.
          </p>
        </div>
      </Reveal>
    </div>
  );
}
