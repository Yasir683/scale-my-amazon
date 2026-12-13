"use client";

import Image from "next/image";
import FadeIn from "@/components/animations/FadeIn";

export default function Banner() {
  return (
    <section
      id="banner"
      className="relative isolate w-full overflow-hidden bg-[#263746]"
    >
      {/* Premium Slate Blue Background */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#263746] via-[#3B5060] to-[#263746]" />

      {/* Soft Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E6CDA8]/5 blur-[100px]" />

      {/* Decorative Left Circles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[230px] top-1/2 hidden h-[460px] w-[460px] -translate-y-1/2 lg:block"
      >
        {[180, 220, 260, 300, 340, 380, 420].map(
          (size) => (
            <div
              key={size}
              style={{ width: size, height: size }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#E6CDA8]/15"
            />
          )
        )}
      </div>

      {/* Decorative Right Circles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[230px] top-1/2 hidden h-[460px] w-[460px] -translate-y-1/2 lg:block"
      >
        {[180, 220, 260, 300, 340, 380, 420].map(
          (size) => (
            <div
              key={size}
              style={{ width: size, height: size }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#E6CDA8]/15"
            />
          )
        )}
      </div>

      {/* Top Accent Line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E6CDA8]/50 to-transparent" />

      {/* Main Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 py-9 text-center sm:px-10 lg:py-11">

        {/* Small Section Heading */}
        <FadeIn delay={0.1}>
          <div className="flex items-center justify-center gap-3">

            <span className="h-px w-10 bg-[#E6CDA8]/50 sm:w-16" />

            <span className="relative flex h-1.5 w-1.5">

              <span className="absolute inline-flex h-full w-full rounded-full bg-[#E6CDA8] opacity-60 motion-safe:animate-ping" />

              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#E6CDA8]" />

            </span>

            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E6CDA8]">

              Our Affiliation

            </p>

            <span className="h-px w-10 bg-[#E6CDA8]/50 sm:w-16" />

          </div>
        </FadeIn>

        {/* Animated Brand Logo */}
        <FadeIn delay={0.2}>
          <div className="banner-logo-float relative mx-auto mt-5 flex h-[65px] w-[135px] items-center justify-center overflow-hidden rounded-lg bg-white px-3 shadow-lg">

            <Image
              src="/logo.png"
              alt="Scale My Amazon Logo"
              width={150}
              height={75}
              className="h-full w-full object-contain"
            />

          </div>
        </FadeIn>

        {/* Main Heading */}
        <FadeIn delay={0.3}>
          <h2 className="mt-5 text-balance text-[28px] font-semibold leading-tight tracking-tight text-white sm:text-[34px] lg:text-[40px]">

            Manager at{" "}

            <span className="text-[#E6CDA8]">
              Scale My Amazon
            </span>

          </h2>
        </FadeIn>

        {/* Professional Description */}
        <FadeIn delay={0.4}>
          <p className="mx-auto mt-3 max-w-[700px] text-sm leading-[1.8] text-[#D5DEE5] sm:text-[15px]">

            Strategic Amazon management, intelligent execution
            and sustainable growth. Helping brands move
            forward with clarity and confidence.

          </p>
        </FadeIn>

        {/* Elegant Divider */}
        <FadeIn delay={0.5}>
          <div className="mx-auto mt-5 h-px w-48 bg-gradient-to-r from-transparent via-[#E6CDA8]/60 to-transparent" />
        </FadeIn>

        {/* Professional Values */}
        <FadeIn delay={0.6}>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-[10px] font-medium uppercase tracking-[0.18em] text-[#E6CDA8]">

            <span>Strategy</span>

            <span className="opacity-50">/</span>

            <span>Performance</span>

            <span className="opacity-50">/</span>

            <span>Growth</span>

          </div>
        </FadeIn>

      </div>

      {/* Bottom Accent Line */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#E6CDA8]/30 to-transparent" />

    </section>
  );
}