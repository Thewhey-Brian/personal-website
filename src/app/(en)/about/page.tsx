import { Download, MapPin } from "lucide-react";
import Link from "next/link";
import { Metadata } from "next";

import { ogMeta } from "@/lib/og";

import { Reveal } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "Xinyu (Brian) Guo: AI for science researcher at Yale, USC Ph.D., and builder of shipped AI products. Background, research areas, technical stack, experience and education.",
  alternates: {
    canonical: "https://www.xinyuguo.com/about",
    languages: {
      en: "https://www.xinyuguo.com/about",
      "zh-CN": "https://www.xinyuguo.com/zh/about",
      "x-default": "https://www.xinyuguo.com/about",
    },
  },
  openGraph: { images: ogMeta({ title: "About", kicker: "About", sub: "AI for science researcher at Yale, USC Ph.D., builder of shipped AI products" }).images },
  twitter: ogMeta({ title: "About", kicker: "About", sub: "AI for science researcher at Yale, USC Ph.D., builder of shipped AI products" }).twitter,
};

const GLANCE: [string, string][] = [
  ["Now", "Postdoctoral Associate, Yale University · AI for science"],
  ["Focus", "Biological & genomic foundation models · scientific AI agents"],
  ["Training", "Ph.D. USC 2026 · M.S. Johns Hopkins · B.A. WashU"],
  ["Industry", "Abbott Cancer Diagnostics, genomic AI (2026)"],
  ["Shipped", "RallyAI and Doover, solo-built iOS apps on the App Store"],
  ["Open to", "AI labs · biotech · founders and investors in AI × bio"],
];

const RESEARCH_AREAS = [
  "Biological & genomic foundation models",
  "LLM agents for science & tool use",
  "Cancer genomics & precision oncology",
  "Variant-effect prediction (SNV, SV, fusion)",
  "Single-cell & spatial transcriptomics",
  "Self-supervised & contrastive learning",
  "Computer vision & on-device ML",
  "Benchmark design & model evaluation",
];

const TECHNICAL_SKILLS = [
  "Python · R · C++ · SQL · Bash · TypeScript · Swift",
  "PyTorch · PyTorch Geometric · JAX · Hugging Face",
  "LLM pretraining · SFT · RL · agents & tool use",
  "Transformers · GNN / GAT · state-space models (Mamba)",
  "Computer vision · pose estimation · Core ML on-device",
  "RNA-seq · ChIP-seq · ATAC-seq · NGS somatic calling",
  "Next.js · React · FastAPI · iOS · Vercel",
  "AWS SageMaker · Bedrock · HealthOmics · Docker",
  "Multi-GPU distributed training · HPC",
];

const EXPERIENCE = [
  {
    when: "2026 — now",
    what: "Postdoctoral Associate",
    where: "Yale University — foundation models & generative modeling",
  },
  {
    when: "Summer 2026",
    what: "AI Research Scientist Intern",
    where: "Abbott Cancer Diagnostics — genomic AI & precision oncology",
  },
  {
    when: "2022 — 2026",
    what: "Graduate Researcher",
    where: "University of Southern California — biological pathology AI/ML",
  },
  {
    when: "2020 — 2022",
    what: "Graduate Researcher",
    where: "Johns Hopkins University — statistical genetics, multi-omics",
  },
  {
    when: "2020",
    what: "Research Assistant",
    where: "Washington University in St. Louis — clinical informatics",
  },
];

const EDUCATION = [
  {
    when: "2022 — 2026",
    what: "Ph.D., Computational Biology & Bioinformatics",
    where: "University of Southern California · Viterbi Fellow",
  },
  {
    when: "2020 — 2022",
    what: "M.S., Biostatistics",
    where: "Johns Hopkins University · Delta Omega Honor Society",
  },
  {
    when: "2018 — 2020",
    what: "B.A., Mathematics & Computer Science",
    where: "Washington University in St. Louis · Cum Laude",
  },
];

interface Entry {
  when: string;
  what: string;
  where: string;
}

/** Dates in mono in their own column, so the sequence scans vertically. */
function Timeline({ entries }: { entries: Entry[] }) {
  return (
    <ol className="mt-6 space-y-7">
      {entries.map((entry) => (
        <li
          key={`${entry.when}-${entry.what}`}
          className="grid gap-1 sm:grid-cols-[8rem_1fr] sm:gap-4"
        >
          <span className="pt-1 font-mono text-xs uppercase tracking-[0.1em] text-signal">
            {entry.when}
          </span>
          <div>
            <p className="text-lg font-semibold">{entry.what}</p>
            <p className="mt-0.5 text-[15px] text-muted-foreground">
              {entry.where}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 pb-24 pt-10 sm:px-6 md:pt-20">
      <div className="grid gap-14 md:grid-cols-[minmax(0,18rem)_minmax(0,1fr)] md:gap-16">
        {/* portrait rail */}
        <Reveal>
          <div className="md:sticky md:top-24">
            <div className="max-w-56 overflow-hidden rounded-xl border border-border bg-surface md:max-w-none">
              <img
                src="/headshot.jpg"
                alt="Xinyu (Brian) Guo"
                className="aspect-square w-full object-cover motion-safe:transition-transform motion-safe:duration-1000 hover:scale-105 md:aspect-[4/5]"
              />
            </div>

            <h1 className="mt-6 text-2xl">郭昕育 Xinyu Guo</h1>
            <p className="mt-1 text-[15px] text-muted-foreground">
              AI researcher · builder · founder
            </p>
            <p className="mt-3 flex items-center gap-2 font-mono text-xs text-muted-foreground">
              <MapPin className="h-3.5 w-3.5" />
              New Haven, CT
            </p>

            <Link
              href="/cv.pdf"
              target="_blank"
              className="group mt-6 inline-flex items-center gap-2 rounded-full bg-signal px-6 py-3 text-sm font-semibold text-signal-foreground transition-opacity hover:opacity-90"
            >
              <Download className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              Download CV
            </Link>
          </div>
        </Reveal>

        <div className="min-w-0 space-y-16">
          <Reveal>
            <section>
              <h2 className="text-3xl md:text-4xl">At a glance</h2>
              <dl className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-[7rem_1fr]">
                {GLANCE.map(([k, v]) => (
                  <div key={k} className="contents">
                    <dt className="font-mono text-xs uppercase tracking-[0.1em] text-signal sm:pt-1">{k}</dt>
                    <dd className="text-[15px] leading-relaxed text-muted-foreground">{v}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <h2 className="text-3xl">Background</h2>
              <div className="mt-5 space-y-5 text-[1.0625rem] leading-[1.7] text-muted-foreground">
                <p>
                  I work on AI for science: foundation models that read DNA,
                  RNA and single-cell data, and the agents that let scientists
                  use them responsibly. I am a Postdoctoral Associate at Yale
                  with Dr. Lucila Ohno-Machado, after a Ph.D. in Computational
                  Biology &amp; Bioinformatics at USC and a summer at Abbott
                  Cancer Diagnostics evaluating genomic foundation models on
                  real tumor cohorts.
                </p>
                <p>
                  I also like shipping. I have taken two AI products from idea
                  to the App Store, <Link href="/projects/rallyai" className="text-foreground underline underline-offset-4 decoration-border hover:decoration-signal">RallyAI</Link> for
                  tennis and <Link href="/projects/doover" className="text-foreground underline underline-offset-4 decoration-border hover:decoration-signal">Doover</Link> for
                  photo editing, doing the modeling, the app and the launch
                  myself. Research taught me to be careful with claims; building
                  taught me to be fast with everything else. I try to bring both
                  to every team I work with.
                </p>
                <p>
                  Outside work I am usually behind a camera, chasing moments
                  that say something about the people in them.
                </p>
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <h2 className="text-3xl">Research areas</h2>
              <div className="mt-5 flex flex-wrap gap-2">
                {RESEARCH_AREAS.map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-sm text-muted-foreground"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <span className="label-mono">Technical</span>
              <div className="mt-5 flex flex-wrap gap-2">
                {TECHNICAL_SKILLS.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-sm text-muted-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <span className="label-mono">Experience</span>
              <Timeline entries={EXPERIENCE} />
            </section>
          </Reveal>

          <Reveal>
            <section>
              <span className="label-mono">Education</span>
              <Timeline entries={EDUCATION} />
            </section>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
