"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Bug, FolderCheck, Network, Users } from "lucide-react";

// Mtandao's own track record (confirmed December 2026).
const stats = [
  { icon: Users, value: 50, label: "Users Protected" },
  { icon: Bug, value: 100000, label: "Threats Neutralised" },
  { icon: FolderCheck, value: 40, label: "Projects Handled" },
  { icon: Network, value: 75, label: "Networks Secured" },
];

const DURATION = 1800;

export default function Stats() {
  const ref = useRef<HTMLElement>(null);
  // Start at the final figures so the server-rendered HTML (what search engines, link
  // previews and visitors without JavaScript see) shows the real numbers, never "0+".
  const [progress, setProgress] = useState(1);

  // Count up from zero the first time the section scrolls into view.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Only animate when the section is still below the fold, so nobody sees a row of zeros.
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    // Timers rather than requestAnimationFrame: animation frames stall in background tabs,
    // preview renderers and some crawlers, which used to leave the counters stuck at "0+".
    // The reset to zero happens only once the observer fires (just before the section
    // scrolls into view), so if it never fires the real figures stay on screen.
    let timer = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      setProgress(0);
      const start = Date.now();
      timer = window.setInterval(() => {
        const t = Math.min((Date.now() - start) / DURATION, 1);
        setProgress(1 - Math.pow(1 - t, 3));
        if (t >= 1) window.clearInterval(timer);
      }, 30);
    }, { rootMargin: "0px 0px 80px 0px" });
    observer.observe(el);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  return (
    <section ref={ref} className="relative py-24 text-white">
      <Image src="/slides/engineer-servers.jpg" alt="" fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-bar/85" />
      <div className="relative max-w-6xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map(({ icon: Icon, value, label }, i) => (
          <div
            key={label}
            data-reveal
            style={{ "--d": `${i * 100}ms` } as React.CSSProperties}
            className="group rounded-md border border-white/15 bg-white/5 px-4 py-8 text-center backdrop-blur-sm transition-[border-color,background-color,translate] duration-300 hover:-translate-y-1.5 hover:border-signal/60 hover:bg-white/10"
          >
            <Icon className="icon-bounce mx-auto mb-4 w-9 h-9 text-signal" aria-hidden="true" />
            <p className="font-display text-3xl md:text-4xl font-bold tabular-nums">
              {Math.round(value * progress).toLocaleString()}+
            </p>
            <p className="mt-2 text-sm uppercase tracking-wide text-white/75">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
