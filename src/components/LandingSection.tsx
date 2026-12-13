import MotionWrapper from "@/components/MotionWrapper";
import Image from "next/image";
import Link from "next/link";

export default function LandingSection() {
  return (
    <section
      id="home"
      className="relative isolate grid min-h-[100svh] w-full grid-rows-[1fr_auto] overflow-hidden bg-[#171717] px-5 pb-5 pt-[100px] sm:px-8 lg:pb-6 lg:pt-[110px]"
    >
      {/* Responsive Full Screen Background Image */}
      <Image
        src="/landing-bg4.png"
        alt="Yasir Aslam - Amazon Growth Expert"
        fill
        priority
        sizes="100vw"
        className="pointer-events-none object-cover object-[85%_center] sm:object-[80%_center] lg:object-[65%_12%]"
      />

      {/* Mobile Cinematic Overlay */}
      <div
        className="pointer-events-none absolute inset-0 lg:hidden"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.03) 18%, rgba(0,0,0,0.05) 32%, rgba(0,0,0,0.55) 50%, rgba(0,0,0,0.82) 72%, rgba(0,0,0,0.95) 100%)",
        }}
      />

      {/* Desktop Overlays */}
      <div className="pointer-events-none absolute inset-0 hidden bg-black/25 lg:block" />

      <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-black/60 via-black/30 to-transparent lg:block" />

      <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-t from-black/60 via-transparent to-black/25 lg:block" />

      {/* Main Content */}
      <div className="relative z-10 flex w-full items-end justify-center pb-5 pt-[clamp(160px,27svh,245px)] lg:items-center lg:py-5">

        <div className="mx-auto flex w-full max-w-[1000px] flex-col items-center text-center lg:-translate-x-[5vw]">

          {/* Small Heading */}
          <MotionWrapper delay={0.2}>
            <div className="flex items-center justify-center gap-2.5">
              <span className="landing-pulse h-2 w-2 shrink-0 rounded-full bg-[#FF9900]" />

              <h4 className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#FFAD42] sm:text-xs lg:tracking-[0.2em]">
                Your Trusted Growth Partner
              </h4>
            </div>
          </MotionWrapper>

          {/* Main Heading */}
          <MotionWrapper delay={0.4}>
            <h1 className="mt-3 text-[clamp(25px,6.5vw,34px)] font-semibold leading-[1.25] tracking-tight text-white lg:mt-5 lg:text-[clamp(26px,3vw,38px)] xl:whitespace-nowrap">
              The Amazon Expert That Gets You{" "}
              <span className="text-[#FF9900]">
                Seen &amp; Sold.
              </span>
            </h1>
          </MotionWrapper>

          {/* Orange Decorative Line */}
          <MotionWrapper delay={0.5}>
            <div className="mx-auto mt-3 h-[2px] w-12 rounded-full bg-[#FF9900] lg:mt-5" />
          </MotionWrapper>

          {/* Professional Description */}
          <MotionWrapper delay={0.6}>
            <p className="mx-auto mt-3 max-w-[650px] text-[12px] font-normal leading-[1.75] text-slate-200 sm:text-[15px] lg:mt-5 lg:leading-[1.8]">
              From the warehouse floor to the top of search
              results, we help brands dominate Amazon with
              data-backed PPC, sharp listing optimization
              and end-to-end account management built to
              maximize your ROI.
            </p>
          </MotionWrapper>

          {/* Get Started Button & Tagline */}
          <MotionWrapper delay={0.8}>
            <div className="mt-5 flex flex-col items-center justify-center gap-3 lg:mt-7 lg:flex-row lg:gap-5">

              <Link
                href="#services"
                className="landing-shine group relative inline-flex shrink-0 items-center justify-center gap-4 overflow-hidden rounded-lg bg-gradient-to-r from-[#FF9900] to-[#FFAD33] px-7 py-3 text-sm font-semibold text-[#171717] shadow-[0_8px_25px_rgba(255,153,0,0.2)] transition-all duration-300 motion-safe:hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(255,153,0,0.35)] lg:py-3.5"
              >
                <span className="relative z-10">
                  Get Started
                </span>

                <svg
                  className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 12h15m-6-6 6 6-6 6" />
                </svg>
              </Link>

              {/* Desktop Vertical Divider */}
              <span className="hidden h-8 w-px bg-white/25 lg:block" />

              {/* Supporting Tagline */}
              <p className="text-[8px] font-medium uppercase tracking-[0.12em] text-white/70 lg:text-[10px]">
                Strategy. Execution. Sustainable Growth.
              </p>
            </div>
          </MotionWrapper>
        </div>
      </div>

      {/* Bottom Elements */}
      <div className="relative z-20 grid w-full grid-cols-1 items-end lg:grid-cols-[1fr_auto_1fr]">

        {/* Floating Business Growth Card — Desktop Only */}
        <div className="landing-float mb-2 hidden w-fit items-center gap-3 rounded-xl border border-white/25 bg-black/25 px-4 py-3 shadow-[0_8px_30px_rgba(0,0,0,0.15)] backdrop-blur-md lg:flex">

          <div className="landing-growth-icon flex h-9 w-9 shrink-0 items-center justify-center text-[#FF9900]">
            <svg
              className="h-8 w-8"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="3"
                y="15"
                width="4"
                height="6"
                rx="1"
                fill="currentColor"
              />

              <rect
                x="10"
                y="11"
                width="4"
                height="10"
                rx="1"
                fill="currentColor"
              />

              <rect
                x="17"
                y="7"
                width="4"
                height="14"
                rx="1"
                fill="currentColor"
              />

              <path
                d="M3 11L9 6L13 8L21 2M16 2H21V7"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="h-8 w-px bg-white/25" />

          <div>
            <p className="text-xs font-semibold text-white">
              Business Growth
            </p>

            <p className="mt-1 text-[10px] text-white/65">
              Performance Driven
            </p>
          </div>
        </div>

        {/* Modern Animated Scroll Indicator */}
        <div className="mx-auto w-fit lg:-translate-x-[5vw]">
          <Link
            href="#services"
            aria-label="Scroll to explore services"
            className="hero-scroll-float group flex w-fit items-center justify-center gap-3 rounded-full border border-white/25 bg-black/15 px-3 py-2 backdrop-blur-sm transition-colors duration-300 hover:border-[#FF9900]/60 hover:bg-black/30 lg:px-4 lg:py-2.5"
          >
            {/* Animated Mouse Icon */}
            <div className="flex h-6 w-[15px] shrink-0 justify-center rounded-full border border-white/80 pt-1 lg:h-7 lg:w-[17px] lg:pt-1.5">
              <span className="hero-mouse-dot h-[5px] w-[5px] rounded-full bg-[#FF9900]" />
            </div>

            <span className="whitespace-nowrap text-[8px] font-medium uppercase tracking-[0.18em] text-white/90 transition-colors group-hover:text-[#FF9900] lg:text-[9px]">
              Scroll to Explore
            </span>

            <svg
              className="hero-scroll-arrow h-4 w-4 shrink-0 text-[#FF9900]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </Link>
        </div>

        {/* Space for Existing WhatsApp Button */}
        <div className="hidden lg:block" />
      </div>
    </section>
  );
}