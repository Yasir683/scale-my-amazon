"use client";

import {
  MessageCircle,
  Mail,
  Phone,
  ArrowUpRight,
  Clock3,
} from "lucide-react";

import MotionWrapper from "@/components/MotionWrapper";
import FadeIn from "@/components/animations/FadeIn";

const contactMethods = [
  {
    title: "WhatsApp",
    value: "+92 321-4542449",
    href: "https://wa.me/923214542449",
    icon: MessageCircle,
    external: true,
  },
  {
    title: "Email Address",
    value: "chaudharyyasirbwn@email.com",
    href: "mailto:chaudharyyasirbwn@email.com",
    icon: Mail,
    external: false,
  },
  {
    title: "Direct Phone Call",
    value: "+92 321-4542449",
    href: "tel:+923214542449",
    icon: Phone,
    external: false,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative isolate flex min-h-[100svh] w-full flex-col justify-center overflow-hidden bg-[#F4F3EF] pb-8 pt-[108px]"
    >
      {/* Subtle Background Lighting */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full bg-[#BACBD1]/25 blur-[120px]" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-white/80 blur-[100px]" />

      <MotionWrapper>
        <div className="relative mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-12">

          {/* Main Contact Layout */}
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">

            {/* Left Side */}
            <FadeIn direction="left">

              <div>

                {/* Small Heading */}
                <div className="flex items-center gap-3">
                  <span className="h-px w-9 bg-[#536D79]" />

                  <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#536D79]">
                    Let's Connect
                  </span>
                </div>

                {/* Main Heading */}
                <h2 className="mt-5 text-balance text-[clamp(34px,4vw,52px)] font-semibold leading-[1.13] tracking-tight text-[#202D36]">
                  Let's Build Your Next Amazon{" "}
                  <span className="text-[#536D79]">
                    Success Story.
                  </span>
                </h2>

                {/* Description */}
                <p className="mt-5 max-w-lg text-sm leading-[1.9] text-[#657078] sm:text-[15px]">
                  Whether you're launching your first product
                  or scaling an established brand, let's discuss
                  the right strategy for your Amazon business.
                </p>

                {/* Availability */}
                <div className="mt-6 flex items-center gap-2.5">

                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-[#39805D] opacity-60 motion-safe:animate-ping" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#39805D]" />
                  </span>

                  <span className="text-xs font-medium text-[#39805D]">
                    Available for consultations
                  </span>

                </div>

                {/* Primary CTA */}
                <a
                  href="https://wa.me/923214542449"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-7 inline-flex items-center justify-center gap-3 rounded-xl bg-[#233640] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(35,54,64,0.15)] transition-all duration-300 motion-safe:hover:-translate-y-1 hover:bg-[#344D59] hover:shadow-xl"
                >
                  <MessageCircle
                    className="h-5 w-5"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />

                  Start a Conversation

                  <ArrowUpRight
                    className="ml-2 h-4 w-4 transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                </a>

              </div>

            </FadeIn>

            {/* Right Side Contact Card */}
            <FadeIn direction="right" delay={0.2}>

              <div className="relative overflow-hidden rounded-2xl border border-[#DFE3E3] bg-white p-6 shadow-[0_15px_50px_rgba(35,54,64,0.06)] sm:p-8">

                {/* Decorative Accent */}
                <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#233640] via-[#8198A3] to-[#D6E0E4]" />

                <h3 className="text-2xl font-semibold tracking-tight text-[#202D36]">
                  Get in Touch
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-[#657078]">
                  Choose your preferred way to connect.
                </p>

                {/* Contact Methods */}
                <div className="mt-5 divide-y divide-[#E5E8E8] border-y border-[#E5E8E8]">

                  {contactMethods.map((item) => {
                    const Icon = item.icon;

                    return (
                      <a
                        key={item.title}
                        href={item.href}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noopener noreferrer" : undefined}
                        className="group flex items-center gap-3 rounded-lg py-4 transition-all duration-300 hover:bg-[#F4F7F8] sm:gap-4"
                      >

                        {/* Contact Icon */}
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E0E7E9] bg-[#EDF1F2] text-[#536D79] transition-all duration-300 group-hover:border-[#233640] group-hover:bg-[#233640] group-hover:text-white">

                          <Icon
                            className="h-5 w-5 transition-transform duration-300 motion-safe:group-hover:scale-110"
                            strokeWidth={1.6}
                            aria-hidden="true"
                          />

                        </div>

                        {/* Contact Information */}
                        <div className="min-w-0 flex-1">

                          <p className="text-[11px] font-medium text-[#657078]">
                            {item.title}
                          </p>

                          <p className="mt-1 break-all text-[13px] font-semibold tracking-tight text-[#202D36] transition-colors group-hover:text-[#536D79]">
                            {item.value}
                          </p>

                        </div>

                        {/* Arrow */}
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-[#8198A3] transition-all duration-300 group-hover:text-[#233640] motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />

                      </a>
                    );
                  })}

                </div>

                {/* Consultation Availability */}
                <div className="mt-5 flex items-center gap-3">

                  <Clock3
                    className="h-4 w-4 shrink-0 text-[#536D79]"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />

                  <p className="text-xs font-medium text-[#657078]">
                    Available 7 days a week
                  </p>

                </div>

              </div>

            </FadeIn>

          </div>

          {/* Personal Branding */}
          <FadeIn delay={0.4}>

            <div className="mt-10 flex flex-col gap-4 border-t border-[#D9DEDE] pt-5 sm:flex-row sm:items-center sm:justify-between">

              <div>

                <p className="text-base font-semibold tracking-tight text-[#202D36]">
                  Yasir Aslam
                </p>

                <p className="mt-1 text-[11px] leading-relaxed text-[#657078]">
                  Amazon Private Label &amp; Account Management Expert
                </p>

              </div>

              <div className="flex items-center gap-3">

                <span className="h-7 w-px bg-[#CBD4D7]" />

                <span className="text-sm font-semibold tracking-tight text-[#536D79]">
                  Scale My Amazon
                </span>

              </div>

            </div>

          </FadeIn>

        </div>

      </MotionWrapper>

    </section>
  );
}