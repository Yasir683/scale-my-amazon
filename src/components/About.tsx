"use client";

import { useEffect, useRef, useState } from "react";

import {
  BriefcaseBusiness,
  Award,
  TrendingUp,
  LayoutDashboard,
  ChartNoAxesCombined,
  ScanSearch,
  Headset,
  ShieldCheck,
  Eye,
  Handshake,
  CheckCircle2,
} from "lucide-react";

import FadeIn from "@/components/animations/FadeIn";

/* Animated Number Counter */

function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
}: {
  value: number;
  prefix?: string;
  suffix?: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    let frame = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        observer.disconnect();

        if (
          window.matchMedia(
            "(prefers-reduced-motion: reduce)"
          ).matches
        ) {
          setCount(value);
          return;
        }

        const duration = 1800;
        const startTime = performance.now();

        const animate = (now: number) => {
          const progress = Math.min(
            (now - startTime) / duration,
            1
          );

          const eased = 1 - Math.pow(1 - progress, 3);

          setCount(Math.round(value * eased));

          if (progress < 1) {
            frame = requestAnimationFrame(animate);
          }
        };

        frame = requestAnimationFrame(animate);
      },
      { threshold: 0.3 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <span ref={ref}>
      {prefix}
      {count}
      {suffix}
    </span>
  );
}

/* Achievement Data */

const achievements = [
  {
    value: 4,
    suffix: "+",
    title: "Years of Experience",
    icon: BriefcaseBusiness,
  },
  {
    value: 100,
    suffix: "+",
    title: "Successful Brands",
    icon: Award,
  },
  {
    value: 10,
    prefix: "$",
    suffix: "M+",
    title: "Revenue Generated",
    icon: TrendingUp,
  },
];

/* Professional Expertise */

const expertise = [
  {
    title: "Amazon Seller Central Management",
    icon: LayoutDashboard,
  },
  {
    title: "Data-Driven Strategy",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Competitive Analysis",
    icon: ScanSearch,
  },
  {
    title: "Dedicated Client Support",
    icon: Headset,
  },
];

/* Working Approach */

const approach = [
  "Research & Analysis",
  "Strategic Planning",
  "Precision Execution",
  "Continuous Optimization",
];

/* Core Values */

const values = [
  {
    title: "Integrity",
    icon: ShieldCheck,
  },
  {
    title: "Transparency",
    icon: Eye,
  },
  {
    title: "Commitment",
    icon: Handshake,
  },
  {
    title: "Excellence",
    icon: CheckCircle2,
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative isolate flex min-h-[100svh] w-full flex-col justify-center overflow-hidden bg-[#E8EEED] pb-5 pt-[108px]"
    >

      {/* Background Effects */}

      <div className="pointer-events-none absolute -right-32 -top-32 h-[350px] w-[350px] rounded-full bg-[#B7CEC3]/35 blur-[110px]" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[350px] w-[350px] rounded-full bg-white/70 blur-[110px]" />

      {/* Compact Main Container */}

      <div className="relative mx-auto flex w-full max-w-[1280px] flex-col gap-[clamp(10px,2svh,20px)] px-6 sm:px-10 lg:px-12">

        {/* Section Heading */}

        <FadeIn delay={0.1}>
          <div className="text-center">

            <div className="flex items-center justify-center gap-3">

              <span className="h-px w-8 bg-[#54776F]/60" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#42665D]">

                About Me

              </span>

              <span className="h-px w-8 bg-[#54776F]/60" />

            </div>

            <h2 className="mt-2 text-balance text-[clamp(24px,4.5svh,34px)] font-semibold leading-tight tracking-tight text-[#203B35]">

              Built on Experience.{" "}

              <span className="text-[#54776F]">

                Driven by Results.

              </span>

            </h2>

          </div>
        </FadeIn>

        {/* Compact Achievement Statistics */}

        <FadeIn delay={0.2}>

          <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-[#203B35] via-[#294B42] to-[#203B35] px-4 py-[clamp(10px,1.8svh,18px)] shadow-[0_8px_25px_rgba(32,59,53,0.10)] sm:px-6">

            <div className="pointer-events-none absolute -right-20 -top-24 h-60 w-60 rounded-full bg-[#C4D7C3]/10 blur-[70px]" />

            <div className="relative grid divide-y divide-white/15 sm:grid-cols-3 sm:divide-x sm:divide-y-0">

              {achievements.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="group flex flex-col items-center px-3 py-3 text-center sm:py-1"
                  >

                    <Icon
                      className="mb-1.5 h-5 w-5 text-[#C4D7C3] transition-transform duration-300 motion-safe:group-hover:-translate-y-1"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />

                    <p className="text-[clamp(28px,5.5svh,40px)] font-semibold leading-none tracking-tight text-white tabular-nums">

                      <AnimatedCounter
                        value={item.value}
                        prefix={item.prefix}
                        suffix={item.suffix}
                      />

                    </p>

                    <p className="mt-1.5 text-[11px] font-medium tracking-wide text-[#C4D7C3]">

                      {item.title}

                    </p>

                  </div>
                );
              })}

            </div>
          </div>

        </FadeIn>

        {/* Expertise & Working Approach */}

        <div className="grid gap-5 lg:grid-cols-2 lg:gap-12">

          {/* Professional Expertise */}

          <FadeIn direction="left" delay={0.3}>

            <div>

              <h3 className="text-base font-semibold tracking-tight text-[#203B35]">

                My Professional Expertise

              </h3>

              <div className="mt-2 space-y-1">

                {expertise.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <FadeIn
                      key={item.title}
                      delay={0.35 + index * 0.1}
                    >

                      <div className="group flex min-h-[34px] items-center gap-3 rounded-lg px-2 py-1 transition-all duration-300 hover:bg-white/70">

                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#DCE5E1] bg-white text-[#42665D] transition-colors duration-300 group-hover:border-[#42665D] group-hover:bg-[#42665D] group-hover:text-white">

                          <Icon
                            className="h-3.5 w-3.5"
                            strokeWidth={1.7}
                            aria-hidden="true"
                          />

                        </div>

                        <p className="text-xs font-medium leading-snug text-[#203B35]">

                          {item.title}

                        </p>

                      </div>

                    </FadeIn>
                  );
                })}

              </div>

            </div>

          </FadeIn>

          {/* Working Approach */}

          <FadeIn direction="right" delay={0.4}>

            <div>

              <h3 className="text-base font-semibold tracking-tight text-[#203B35]">

                My Working Approach

              </h3>

              <div className="mt-2">

                {approach.map((item, index) => (

                  <FadeIn
                    key={item}
                    delay={0.4 + index * 0.1}
                  >

                    <div className="group flex min-h-[37px] items-center gap-3 border-b border-[#CDDAD5] py-2 transition-all duration-300 hover:border-[#54776F] motion-safe:hover:translate-x-1">

                      <span className="text-[11px] font-semibold tracking-wider text-[#54776F]">

                        {String(index + 1).padStart(2, "0")}

                      </span>

                      <p className="flex-1 text-xs font-medium text-[#203B35]">

                        {item}

                      </p>

                      <CheckCircle2
                        className="h-3.5 w-3.5 shrink-0 text-[#54776F] opacity-60 transition-opacity group-hover:opacity-100"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />

                    </div>

                  </FadeIn>

                ))}

              </div>

            </div>

          </FadeIn>

        </div>

        {/* Compact Core Values Row */}

        <FadeIn delay={0.7}>

          <div className="rounded-lg border border-[#D8E2DD] bg-white/75 px-4 py-3 shadow-[0_5px_15px_rgba(32,59,53,0.03)]">

            <div className="flex flex-col items-center gap-3 lg:flex-row lg:gap-6">

              <h3 className="shrink-0 text-xs font-semibold text-[#203B35]">

                My Core Values

              </h3>

              <span className="hidden h-6 w-px bg-[#D8E2DD] lg:block" />

              <div className="grid w-full flex-1 grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4">

                {values.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="group flex items-center justify-center gap-2"
                    >

                      <Icon
                        className="h-4 w-4 shrink-0 text-[#42665D] transition-transform duration-300 motion-safe:group-hover:scale-125"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />

                      <span className="text-[11px] font-medium text-[#203B35]">

                        {item.title}

                      </span>

                    </div>
                  );
                })}

              </div>

            </div>

          </div>

        </FadeIn>

      </div>

      {/* Bottom Divider */}

      <div className="absolute inset-x-0 bottom-0 h-px bg-[#CDDAD5]" />

    </section>
  );
}