import Link from "next/link";
import { Github, GraduationCap, Linkedin, Mail, Twitter } from "lucide-react";

import { DEFAULT_LOCALE, localePath, type Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

const socialLinks = [
  { name: "GitHub", href: "https://github.com/Thewhey-Brian", icon: Github },
  { name: "Twitter", href: "https://x.com/BrianXinyu", icon: Twitter },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/xinyu-guo-5408/",
    icon: Linkedin,
  },
  { name: "Google Scholar", href: "https://scholar.google.com/citations?user=F8JBdfEAAAAJ&hl=en", icon: GraduationCap },
  { name: "Email", href: "mailto:xyguo1202@gmail.com", icon: Mail },
];

export function Footer({ locale = DEFAULT_LOCALE }: { locale?: Locale }) {
  const t = getMessages(locale);

  const navLinks = [
    { name: t.nav.about, href: localePath("/about", locale) },
    { name: t.nav.publications, href: localePath("/publications", locale) },
    { name: t.nav.projects, href: localePath("/projects", locale) },
    { name: t.nav.contact, href: localePath("/contact", locale) },
  ];

  return (
    <footer className="border-t border-border bg-background">
      <div className="container mx-auto max-w-6xl px-6 py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <Link
              href={localePath("/", locale)}
              className="font-display text-2xl tracking-tight"
            >
              {locale === "zh" ? "郭昕育" : "Xinyu Guo"}
            </Link>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {locale === "zh"
                ? "我在耶鲁大学研究 AI 与基因组学，也开发科研工具和创意软件。"
                : "I study AI and genomics at Yale and develop tools for research and creative work."}
            </p>
          </div>

          <nav className="flex flex-col gap-2.5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="link-wipe w-fit font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-col-reverse items-center gap-6 border-t border-border pt-7 sm:flex-row sm:justify-between">
          <p className="font-mono text-[11px] text-muted-foreground">
            © {new Date().getFullYear()} {locale === "zh" ? "郭昕育" : "Xinyu Guo"}
          </p>

          <div className="flex items-center gap-1">
            {socialLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                aria-label={link.name}
                className="flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                <link.icon className="h-4 w-4" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
