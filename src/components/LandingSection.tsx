import MotionWrapper from "@/components/MotionWrapper";
import Image from "next/image";
import Link from "next/link";

export default function LandingSection() {
  return (
    <section
      id="home"
      className="relative isolate grid min-h-[100svh] w-full grid-rows-[1fr_auto] overflow-hidden bg-[#171717] px-5 pb-6 pt-[110px] sm:px-8"
    >
      {/* Full Screen Background Image */}
      <Image
        src="/landing-bg4.png"
        alt="Amazon Growth Background"
        fill
        priority
        sizes="100vw"
        className="pointer-events-none object-cover object-[62%_8%] lg:object-[65%_12%]"
      />

      {/* Cinematic Overlay */}
      <div className="pointer-events-none absolute inset-0 bg-black/50 lg:bg-black/25" />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/25" />

      {/* Main Content */}
      <div className="relative z-10 flex w-full items-center justify-center py-5">

        <div className="mx-auto flex w-full max-w-[1000px] flex-col items-center text-center lg:-translate-x-[5vw]">

          {/* Small Heading */}
          <MotionWrapper delay={0.2}>
            <div className="flex items-center justify-center gap-2.5">

              <span className="landing-pulse h-2 w-2 shrink-0 rounded-full bg-[#FF9900]" />

              <h4 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FFAD42] sm:text-xs">
                Your Trusted Growth Partner
              </h4>

            </div>
          </MotionWrapper>

          {/* Main Heading - Single Row on Wide Desktop */}
          <MotionWrapper delay={0.4}>
            <h1 className="mt-5 text-[clamp(26px,3vw,38px)] font-semibold leading-[1.25] tracking-tight text-white xl:whitespace-nowrap">

              The Amazon Expert That Gets You{" "}

              <span className="text-[#FF9900]">
                Seen &amp; Sold.
              </span>

            </h1>
          </MotionWrapper>

          {/* Orange Decorative Line */}
          <MotionWrapper delay={0.5}>
            <div className="mx-auto mt-5 h-[2px] w-12 rounded-full bg-[#FF9900]" />
          </MotionWrapper>

          {/* Professional Description */}
          <MotionWrapper delay={0.6}>
            <p className="mx-auto mt-5 max-w-[650px] text-[13px] font-normal leading-[1.8] text-slate-200 sm:text-[15px]">

              From the warehouse floor to the top of search
              results, we help brands dominate Amazon with
              data-backed PPC, sharp listing optimization
              and end-to-end account management built to
              maximize your ROI.

            </p>
          </MotionWrapper>

          {/* Button & Tagline - Single Row */}
          <MotionWrapper delay={0.8}>
            <div className="mt-7 flex flex-col items-center justify-center gap-4 lg:flex-row lg:gap-5">

              {/* Get Started Button */}
              <Link
                href="#services"
                className="landing-shine group relative inline-flex shrink-0 items-center justify-center gap-4 overflow-hidden rounded-lg bg-gradient-to-r from-[#FF9900] to-[#FFAD33] px-7 py-3.5 text-sm font-semibold text-[#171717] shadow-[0_8px_25px_rgba(255,153,0,0.2)] transition-all duration-300 motion-safe:hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(255,153,0,0.35)]"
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

              {/* Vertical Divider */}
              <span className="hidden h-8 w-px bg-white/25 lg:block" />

              {/* Supporting Tagline */}
              <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-white/70">

                Strategy. Execution. Sustainable Growth.

              </p>

            </div>
          </MotionWrapper>

        </div>

      </div>

      {/* Bottom Elements */}
      <div className="relative z-20 grid w-full grid-cols-1 items-end lg:grid-cols-[1fr_auto_1fr]">

        {/* Floating Business Growth Card */}
        <div className="landing-float mb-2 hidden w-fit items-center gap-3 rounded-xl border border-white/25 bg-black/25 px-4 py-3 shadow-[0_8px_30px_rgba(0,0,0,0.15)] backdrop-blur-md lg:flex">

          {/* Growth Chart Icon */}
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

          {/* Divider */}
          <div className="h-8 w-px bg-white/25" />

          {/* Growth Card Text */}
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
            className="hero-scroll-float group flex w-fit items-center justify-center gap-3 rounded-full border border-white/25 bg-black/15 px-4 py-2.5 backdrop-blur-sm transition-colors duration-300 hover:border-[#FF9900]/60 hover:bg-black/30"
          >

            {/* Animated Mouse Icon */}
            <div className="flex h-7 w-[17px] shrink-0 justify-center rounded-full border border-white/80 pt-1.5">

              <span className="hero-mouse-dot h-[5px] w-[5px] rounded-full bg-[#FF9900]" />

            </div>

            {/* Scroll Text */}
            <span className="whitespace-nowrap text-[9px] font-medium uppercase tracking-[0.18em] text-white/90 transition-colors group-hover:text-[#FF9900]">

              Scroll to Explore

            </span>

            {/* Animated Arrow */}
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