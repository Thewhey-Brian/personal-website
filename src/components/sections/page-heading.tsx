import { RevealLines } from "@/components/motion/reveal";

export function PageHeading({ title, count }: { title: string; count?: number }) {
  return (
    <header className="relative isolate flex min-h-24 items-center justify-between gap-3 md:min-h-36">
      <RevealLines as="h1" lines={[title]} className="text-[clamp(2rem,9vw,5rem)] tracking-[-.05em]" />
      {count !== undefined && <span className="shrink-0 text-sm text-muted-foreground">{count} total</span>}
      <svg aria-hidden="true" className="pointer-events-none absolute top-1/2 -right-3 -z-10 h-full w-[46%] -translate-y-1/2 text-signal opacity-25 [mask-image:linear-gradient(90deg,transparent,black_55%,transparent)]" viewBox="0 0 440 140" fill="none" stroke="currentColor">
        {Array.from({ length: 14 }, (_, i) => (
          <path key={i} d={`M0 70 C90 ${-86+i*18} 135 ${230-i*14} 220 70 S360 ${-40+i*15} 440 70`} strokeDasharray="1 5" strokeLinecap="round" strokeWidth="1.6" className="motion-safe:animate-[trace_6s_linear_infinite]" />
        ))}
      </svg>
    </header>
  );
}
