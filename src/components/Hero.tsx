"use client";

import Image from "next/image";
import {
  Mail,
  ArrowUpRight,
  ArrowDown,
  CheckCircle2,
  MessageCircle,
} from "lucide-react";

import FadeIn from "@/components/animations/FadeIn";

export default function Hero() {
  return (
    <section
  id="profile"
      className="relative flex min-h-[100svh] w-full flex-col overflow-hidden bg-[#F7F5F0] pb-5 pt-[110px]"
    >
      {/* Premium Background Effects */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[400px] w-[400px] rounded-full bg-[#E7DAC5]/40 blur-[120px]" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[350px] w-[350px] rounded-full bg-white/70 blur-[100px]" />

      {/* Main Content */}
      <div className="relative mx-auto grid w-full max-w-[1280px] flex-1 items-center gap-8 px-6 py-4 sm:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 lg:px-12">

        {/* LEFT SIDE CONTENT */}
        <FadeIn direction="left">

          <div className="max-w-[600px]">

            {/* Small Section Heading */}
            <div className="flex items-center gap-3">

              <span className="h-[2px] w-8 bg-[#C77A28]" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A85B15]">

                Meet Your Amazon Expert

              </span>

            </div>

            {/* Main Name */}
            <h2 className="mt-3 text-[clamp(32px,5.8svh,46px)] font-semibold leading-tight tracking-tight text-[#18212B]">

              Yasir Aslam<span className="text-[#C77A28]">.</span>

            </h2>

            {/* Professional Designation */}
            <p className="mt-2 text-[clamp(14px,2.6svh,19px)] font-medium leading-relaxed text-[#A85B15]">

              Amazon Virtual Assistant &amp; E-commerce Expert

            </p>

            {/* Description */}
            <p className="mt-3 max-w-xl text-[clamp(13px,2.1svh,15px)] leading-[1.75] text-[#59616B]">

              Helping Amazon brands scale through strategic
              account management, revenue optimization,
              market expansion and data-driven growth
              strategies designed for sustainable success.

            </p>

            {/* Experience Highlight */}
            <div className="mt-4 flex items-center gap-4 border-y border-[#DDDAD3] py-3">

              <span className="text-[36px] font-semibold leading-none tracking-tight text-[#18212B]">

                4<span className="text-[#C77A28]">+</span>

              </span>

              <span className="h-9 w-px bg-[#D5D0C7]" />

              <div>

                <p className="text-[13px] font-semibold text-[#18212B]">

                  Years of Strategic Experience

                </p>

                <p className="mt-1 text-[11px] text-[#73777D]">

                  Amazon &amp; E-commerce Management

                </p>

              </div>

            </div>

            {/* Expertise */}
            <div className="mt-4 grid gap-x-5 gap-y-3 sm:grid-cols-2">

              {[
                "Amazon Seller Central Expert",
                "PPC Strategy",
                "Listing Optimization",
                "Private Label Management",
              ].map((skill) => (

                <div
                  key={skill}
                  className="flex items-center gap-2"
                >

                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[#A85B15]"
                    strokeWidth={1.7}
                  />

                  <span className="text-xs font-medium text-[#414954]">

                    {skill}

                  </span>

                </div>

              ))}

            </div>

            {/* Compact Professional Quote */}
            <blockquote className="mt-4 border-l-2 border-[#C77A28] pl-3 text-xs italic leading-relaxed text-[#73777D]">

              Trusted by businesses worldwide to generate strong
              Amazon growth through expert optimization and
              proven strategies.

            </blockquote>

            {/* Contact Buttons */}
            <div className="mt-5 flex flex-wrap items-center gap-3">

              {/* WhatsApp */}
              <a
                href="https://wa.me/923097697339"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#18212B] px-5 py-3 text-xs font-semibold text-white shadow-[0_6px_20px_rgba(24,33,43,0.12)] transition-all duration-300 motion-safe:hover:-translate-y-1 hover:bg-[#303C49]"
              >

                <MessageCircle
                  className="h-4 w-4"
                  strokeWidth={1.8}
                />

                Let's Connect

                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />

              </a>

              {/* Email */}
              <a
                href="mailto:yasirchaudharybwn@email.com"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#D5D0C7] bg-white/60 px-5 py-3 text-xs font-semibold text-[#18212B] transition-all duration-300 motion-safe:hover:-translate-y-1 hover:border-[#C77A28] hover:bg-white"
              >

                <Mail
                  className="h-4 w-4"
                  strokeWidth={1.7}
                />

                Email Me

              </a>

            </div>

          </div>

        </FadeIn>

        {/* RIGHT SIDE PROFILE IMAGE */}
        <FadeIn direction="right" delay={0.3}>

          <div className="relative mx-auto w-full max-w-[400px]">

            {/* Decorative Top Frame */}
            <div className="pointer-events-none absolute -right-3 -top-3 h-20 w-20 rounded-tr-2xl border-r border-t border-[#C77A28]/50" />

            {/* Decorative Bottom Frame */}
            <div className="pointer-events-none absolute -bottom-3 -left-3 h-20 w-20 rounded-bl-2xl border-b border-l border-[#C77A28]/50" />

            {/* Premium Image Container */}
            <div className="group relative overflow-hidden rounded-2xl border border-[#E3DED5] bg-white p-2 shadow-[0_15px_45px_rgba(24,33,43,0.10)]">

              {/* Responsive Image Height */}
              <div className="relative aspect-square w-full overflow-hidden rounded-xl lg:aspect-auto lg:h-[clamp(240px,calc(100svh-240px),420px)]">

                <Image
                  src="/Executive Office Portrait.png"
                  alt="Yasir Aslam - Amazon Private Label Expert"
                  fill
                  sizes="(max-width: 1024px) 90vw, 400px"
                  className="object-cover object-[center_40%] transition-transform duration-700 motion-safe:group-hover:scale-[1.025]"
                />

              </div>

              {/* Compact Profile Information */}
              <div className="flex items-center justify-between gap-3 px-3 py-3">

                <div>

                  <p className="text-base font-semibold tracking-tight text-[#18212B]">

                    Yasir Aslam

                  </p>

                  <p className="mt-0.5 text-[11px] font-medium text-[#A85B15]">

                    Expert at Scale My Amazon

                  </p>

                </div>

                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E4DFD6] bg-[#F7F5F0] text-[#A85B15]">

                  <ArrowUpRight
                    className="h-4 w-4"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />

                </div>

              </div>

            </div>

          </div>

        </FadeIn>

      </div>

      {/* Animated Scroll Indicator */}
      <FadeIn delay={0.8}>

        <div className="relative flex justify-center pt-3">

          <a
            href="#services"
            aria-label="Explore my services"
            className="group flex items-center gap-3 rounded-full border border-[#DDDAD3] bg-white/60 px-4 py-2 transition-all duration-300 hover:border-[#C77A28] hover:bg-white"
          >

            <span className="text-[9px] font-semibold uppercase tracking-[0.15em] text-[#59616B]">

              Explore My Services

            </span>

            <ArrowDown
              className="h-3.5 w-3.5 text-[#A85B15] motion-safe:animate-bounce"
              strokeWidth={1.7}
            />

          </a>

        </div>

      </FadeIn>

      {/* Bottom Divider */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-[#E3DED5]" />

    </section>
  );
}