"use client";

import { useEffect, useRef, useState } from "react";

import {
  UserCheck,
  TrendingUp,
  Target,
  Globe,
  CalendarDays,
  Maximize2,
  PlayCircle,
  X,
  ChartNoAxesCombined,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";

import FadeIn from "@/components/animations/FadeIn";


/* Portfolio Interface */

interface PortfolioItem {
  title: string;
  description?: string;
  video?: string;
  image?: string;
  tag?: string;
  year?: string;
  result?: string;
  revenue?: string;
  marketplace?: string;
  strategy?: string;
}


/* Existing Dynamic Data Interface */

interface PortfolioProps {
  cases: {
    title: string;
    marketplace?: string;
    challenge?: string;
    strategy?: string;
    result?: string;
    revenue?: string;
    image?: {
      asset?: {
        url?: string;
      };
    };
  }[];
}


/* Original Portfolio Cases */

const oldCases: PortfolioItem[] = [
  {
    title: "Live Sales Performance Walkthrough",
    description:
      "A real-time walkthrough of Amazon account management, sales performance, and growth strategies in action.",
    video: "/case-study.mp4",
    image: "/case-5.jpg",
    tag: "Live Demo",
    revenue: "£105,548.50",
  },

  {
    title: "Strategic Growth Initiative",
    description:
      "Multi-month campaign resulting in strong revenue growth through listing optimization and strategic scaling.",
    image: "/case-1.png",
    year: "2024",
    revenue: "$237,880.67",
  },

  {
    title: "Top Sales Products Campaign",
    description:
      "Scaling high-performing ASINs through Amazon SEO, conversion optimization, and targeted PPC campaigns.",
    image: "/case-2.png",
    year: "2026",
    revenue: "$98,308.99",
  },

  {
    title: "Year-to-Date Performance",
    description:
      "Sales dashboard analysis with data-driven decisions to maintain consistent growth and profitability.",
    image: "/case-3.png",
    year: "2026",
    revenue: "$114,903.05",
  },

  {
    title: "Advertising ROAS Optimization",
    description:
      "PPC campaign management focused on improving ROAS and increasing profitable advertising sales.",
    image: "/case-4.png",
    year: "2025",
    revenue: "$471,962",
  },
];


/* Animated Revenue Counter */

function AnimatedRevenue({
  value,
}: {
  value: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const element = ref.current;

    const match = value.trim().match(
      /^([$£€]?)([\d,]+)(?:\.(\d+))?$/
    );

    if (!element || !match) return;

    const currency = match[1];

    const amount = Number(
      match[2].replace(/,/g, "") +
        (match[3] ? `.${match[3]}` : "")
    );

    const decimals = match[3]?.length ?? 0;

    if (!Number.isFinite(amount)) return;

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      return;
    }

    if (!("IntersectionObserver" in window)) return;

    let frame = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        observer.disconnect();

        const start = performance.now();
        const duration = 1600;

        const animate = (now: number) => {
          const progress = Math.min(
            (now - start) / duration,
            1
          );

          const eased =
            1 - Math.pow(1 - progress, 3);

          if (progress < 1) {
            setDisplay(
              currency +
                (amount * eased).toLocaleString(
                  "en-US",
                  {
                    minimumFractionDigits: decimals,
                    maximumFractionDigits: decimals,
                  }
                )
            );

            frame = requestAnimationFrame(animate);
          } else {
            setDisplay(value);
          }
        };

        frame = requestAnimationFrame(animate);
      },
      { threshold: 0.2 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <span ref={ref}>
      <span aria-hidden="true">
        {display}
      </span>

      <span className="sr-only">
        {value}
      </span>
    </span>
  );
}


/* Screenshot & Video Component */

function PortfolioMedia({
  item,
  onExpand,
}: {
  item: PortfolioItem;
  onExpand: (src: string, title: string) => void;
}) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0D151D]">

      {item.video ? (

        <video
          src={item.video}
          poster={item.image}
          controls
          muted
          playsInline
          preload="metadata"
          aria-label={item.title}
          className="aspect-video w-full bg-black object-contain"
        />

      ) : item.image ? (

        <button
          type="button"
          onClick={() =>
            onExpand(item.image!, item.title)
          }
          aria-label={`View full screenshot: ${item.title}`}
          className="group/media relative block aspect-video w-full cursor-zoom-in overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E3AE68]"
        >

          {/* Original Screenshot */}

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            className="h-full w-full object-contain transition-transform duration-700 motion-safe:group-hover/media:scale-[1.025]"
          />

          {/* Expand Icon */}

          <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-black/75 text-white backdrop-blur-md transition-all duration-300 group-hover/media:bg-[#E3AE68] group-hover/media:text-[#101820]">

            <Maximize2
              className="h-4 w-4"
              strokeWidth={1.7}
              aria-hidden="true"
            />

          </span>

        </button>

      ) : null}

    </div>
  );
}


/* Personally Managed Indicator */

function ManagedIndicator() {
  return (
    <div className="inline-flex items-center gap-2">

      <UserCheck
        className="h-4 w-4 shrink-0 text-[#A2C8AD]"
        strokeWidth={1.7}
        aria-hidden="true"
      />

      <span className="text-[11px] font-medium text-[#A2C8AD]">

        Personally Managed Account

      </span>

    </div>
  );
}


/* Revenue Display */

function RevenueDisplay({
  revenue,
  featured = false,
}: {
  revenue?: string;
  featured?: boolean;
}) {
  if (!revenue) return null;

  return (
    <div className="relative overflow-hidden rounded-xl border border-[#E3AE68]/15 bg-gradient-to-br from-[#222F39] to-[#18222B] p-4">

      {/* Subtle Golden Glow */}

      <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#E3AE68]/5 blur-[45px]" />

      <div className="relative flex items-center justify-between gap-3">

        <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-[#AAB8C5]">

          Total Revenue Generated

        </p>

        <TrendingUp
          className="h-5 w-5 shrink-0 text-[#E3AE68]"
          strokeWidth={1.6}
          aria-hidden="true"
        />

      </div>

      <p
        className={`relative mt-2 break-words font-semibold leading-tight tracking-tight text-[#E3AE68] tabular-nums ${
          featured
            ? "text-[clamp(30px,4vw,46px)]"
            : "text-[clamp(25px,2.5vw,34px)]"
        }`}
      >

        <AnimatedRevenue
          key={revenue}
          value={revenue}
        />

      </p>

      <div className="relative mt-3 h-px bg-gradient-to-r from-[#E3AE68]/60 to-transparent" />

      <p className="relative mt-3 text-[11px] leading-relaxed text-[#AAB8C5]">

        From an Amazon account I personally managed.

      </p>

    </div>
  );
}


/* Dynamic Case Information */

function CaseDetails({
  item,
}: {
  item: PortfolioItem;
}) {
  return (
    <>

      {item.description && (

        <p className="mt-3 text-[13px] leading-[1.8] text-[#AAB8C5]">

          {item.description}

        </p>

      )}

      {item.strategy &&
        item.strategy !== item.description && (

          <div className="mt-3 border-l-2 border-[#E3AE68]/30 pl-3">

            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#E3AE68]">

              Strategy

            </p>

            <p className="mt-1 text-xs leading-relaxed text-[#AAB8C5]">

              {item.strategy}

            </p>

          </div>

        )}

      {item.result && (

        <div className="mt-3 rounded-lg border border-[#A2C8AD]/15 bg-[#A2C8AD]/5 p-3">

          <div className="flex items-center gap-2">

            <ShieldCheck
              className="h-4 w-4 shrink-0 text-[#A2C8AD]"
              aria-hidden="true"
            />

            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#A2C8AD]">

              Account Results

            </p>

          </div>

          <p className="mt-2 text-xs leading-relaxed text-[#D1DDD5]">

            {item.result}

          </p>

        </div>

      )}

    </>
  );
}


/* Main Portfolio Component */

export default function Portfolio({
  cases = [],
}: PortfolioProps) {

  /* KEEP: Automatic Dynamic Case Studies */

  const newCases: PortfolioItem[] = (
    Array.isArray(cases) ? cases : []
  ).map((item) => ({
    title: item.title,

    description:
      item.challenge || item.strategy || "",

    image:
      item.image?.asset?.url ||
      "/case-default.jpg",

    revenue: item.revenue || "",

    marketplace: item.marketplace,

    strategy: item.strategy,

    result: item.result,
  }));


  /* KEEP: Merge Existing & Automatically Added Cases */

  const allCases = [
    ...oldCases,
    ...newCases,
  ];


  /* Featured Video */

  const featuredIndex = allCases.findIndex(
    (item) => Boolean(item.video)
  );

  const featuredCase =
    featuredIndex >= 0
      ? allCases[featuredIndex]
      : null;

  const remainingCases = allCases.filter(
    (_, index) => index !== featuredIndex
  );


  /* Full Screen Screenshot State */

  const [selectedImage, setSelectedImage] =
    useState<{
      src: string;
      title: string;
    } | null>(null);

  const dialogRef =
    useRef<HTMLDialogElement>(null);


  const openImage = (
    src: string,
    title: string
  ) => {
    setSelectedImage({
      src,
      title,
    });
  };


  useEffect(() => {
    if (
      selectedImage &&
      dialogRef.current &&
      !dialogRef.current.open
    ) {
      dialogRef.current.showModal();
    }
  }, [selectedImage]);


  const closeImage = () => {
    dialogRef.current?.close();
    setSelectedImage(null);
  };


  return (
    <section
      id="portfolio"
      className="relative isolate w-full overflow-hidden bg-[#101820] pb-14 pt-[108px]"
    >

      {/* Premium Background Gradient */}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#101820] via-[#14202A] to-[#101820]" />


      {/* Subtle Background Lighting */}

      <div className="pointer-events-none absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full bg-[#E3AE68]/5 blur-[120px]" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-[#647D8F]/10 blur-[120px]" />


      {/* Minimal Background Grid */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",

          backgroundSize: "50px 50px",
        }}
      />


      {/* Main Container */}

      <div className="relative mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10">


        {/* Heading Animation — KEEP */}

        <FadeIn direction="up">

          <div className="text-center">

            {/* Small Heading */}

            <div className="flex items-center justify-center gap-3">

              <span className="h-px w-8 bg-[#E3AE68]/60" />

              <span className="relative flex h-1.5 w-1.5">

                <span className="absolute h-full w-full rounded-full bg-[#E3AE68] opacity-60 motion-safe:animate-ping" />

                <span className="relative h-1.5 w-1.5 rounded-full bg-[#E3AE68]" />

              </span>

              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E3AE68]">

                Case Studies &amp; Portfolio

              </p>

              <span className="h-px w-8 bg-[#E3AE68]/60" />

            </div>


            {/* Main Heading */}

            <h2 className="mt-3 text-balance text-[clamp(28px,4vw,42px)] font-semibold leading-tight tracking-tight text-[#F8FAFC]">

              Real Results.{" "}

              <span className="text-[#E3AE68]">

                Personally Managed.

              </span>

            </h2>


            {/* Personal Ownership Statement */}

            <p className="mx-auto mt-3 max-w-[750px] text-sm leading-[1.8] text-[#AAB8C5]">

              Every account showcased here has been
              personally managed by me. These case studies
              reflect actual Amazon sales performance,
              strategic execution, and real business
              results achieved through my hands-on
              account management.

            </p>

          </div>

        </FadeIn>


        {/* Professional Highlights */}

        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 rounded-xl border border-white/10 bg-white/[0.025] px-5 py-3">

          {[
            {
              title: "Personally Managed Accounts",
              icon: UserCheck,
            },
            {
              title: "Actual Sales Data",
              icon: ChartNoAxesCombined,
            },
            {
              title: "Hands-On Execution",
              icon: Target,
            },
          ].map((item) => {

            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group flex items-center gap-2"
              >

                <Icon
                  className="h-4 w-4 text-[#E3AE68] transition-transform duration-300 motion-safe:group-hover:scale-110"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />

                <span className="text-xs font-medium text-[#D4DDE5]">

                  {item.title}

                </span>

              </div>
            );

          })}

        </div>


        {/* Featured Video — NO FadeIn */}

        {featuredCase && (

          <article className="group relative mt-6 grid items-center gap-6 overflow-hidden rounded-2xl border border-[#E3AE68]/20 bg-[#19242E] p-4 shadow-[0_15px_50px_rgba(0,0,0,0.15)] lg:grid-cols-[1.1fr_0.9fr] lg:p-5">

            {/* Golden Top Accent */}

            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E3AE68]/60 to-transparent" />


            {/* Original Video */}

            <PortfolioMedia
              item={featuredCase}
              onExpand={openImage}
            />


            {/* Featured Content */}

            <div className="px-2 py-2 lg:px-4">

              <div className="flex flex-wrap items-center gap-3">

                <div className="flex items-center gap-2">

                  <PlayCircle
                    className="h-5 w-5 text-[#E3AE68]"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />

                  <span className="text-[10px] font-semibold uppercase tracking-[0.17em] text-[#E3AE68]">

                    Featured Walkthrough

                  </span>

                </div>

                {featuredCase.tag && (

                  <span className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-[10px] font-medium text-[#CBD5DF]">

                    {featuredCase.tag}

                  </span>

                )}

              </div>


              <h3 className="mt-3 text-[clamp(22px,3vw,30px)] font-semibold leading-tight tracking-tight text-white">

                {featuredCase.title}

              </h3>


              <CaseDetails item={featuredCase} />


              <div className="mt-4">

                <ManagedIndicator />

              </div>


              <div className="mt-4">

                <RevenueDisplay
                  revenue={featuredCase.revenue}
                  featured
                />

              </div>

            </div>

          </article>

        )}


        {/* All Portfolio Cards — NO FadeIn */}

        <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">

          {remainingCases.map((item, index) => (

            <article
              key={`${item.title}-${index}`}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#19242E] shadow-[0_5px_20px_rgba(0,0,0,0.08)] transition-all duration-500 motion-safe:hover:-translate-y-1.5 hover:border-[#E3AE68]/40 hover:shadow-[0_18px_45px_rgba(0,0,0,0.25)]"
            >

              {/* Animated Golden Top Border */}

              <div className="absolute inset-x-0 top-0 z-10 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#E3AE68] to-[#F3D6AC] transition-transform duration-500 group-hover:scale-x-100" />


              {/* Screenshot Frame */}

              <div className="p-3">

                <PortfolioMedia
                  item={item}
                  onExpand={openImage}
                />

              </div>


              {/* Card Content */}

              <div className="flex flex-1 flex-col px-5 pb-5 pt-2">


                {/* Personally Managed & Year */}

                <div className="flex flex-wrap items-center justify-between gap-2">

                  <ManagedIndicator />

                  {item.year && (

                    <div className="flex items-center gap-1.5 text-[11px] text-[#AAB8C5]">

                      <CalendarDays
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />

                      {item.year}

                    </div>

                  )}

                </div>


                {/* Case Study Title */}

                <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight text-white transition-colors duration-300 group-hover:text-[#E3AE68]">

                  {item.title}

                </h3>


                {/* Dynamic Marketplace */}

                {item.marketplace && (

                  <div className="mt-2 flex items-center gap-2">

                    <Globe
                      className="h-3.5 w-3.5 text-[#E3AE68]"
                      aria-hidden="true"
                    />

                    <span className="text-xs font-medium text-[#AAB8C5]">

                      {item.marketplace}

                    </span>

                  </div>

                )}


                {/* Description, Strategy & Results */}

                <CaseDetails item={item} />


                {/* Original Revenue */}

                <div className="mt-auto pt-5">

                  <RevenueDisplay
                    revenue={item.revenue}
                  />

                </div>


                {/* View Original Screenshot */}

                {item.image && !item.video && (

                  <button
                    type="button"
                    onClick={() =>
                      openImage(
                        item.image!,
                        item.title
                      )
                    }
                    className="group/link mt-4 flex w-full items-center justify-between gap-3 border-t border-white/10 pt-3 text-left text-xs font-medium text-[#AAB8C5] transition-colors duration-300 hover:text-[#E3AE68]"
                  >

                    View Original Sales Screenshot

                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[#E3AE68] transition-transform duration-300 motion-safe:group-hover/link:-translate-y-0.5 motion-safe:group-hover/link:translate-x-0.5"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />

                  </button>

                )}

              </div>

            </article>

          ))}

        </div>


        {/* Professional Bottom Statement */}

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2 border-t border-white/10 pt-5">

          <ShieldCheck
            className="h-4 w-4 text-[#E3AE68]"
            strokeWidth={1.6}
            aria-hidden="true"
          />

          <p className="text-center text-[11px] font-medium tracking-wide text-[#AAB8C5]">

            Real Accounts. Real Performance.
            Personal Accountability.

          </p>

        </div>

      </div>


      {/* Full Screen Screenshot Preview */}

      <dialog
        ref={dialogRef}
        aria-label="Original Amazon sales screenshot"
        onClose={() => setSelectedImage(null)}
        onClick={(event) => {
          if (
            event.target === event.currentTarget
          ) {
            closeImage();
          }
        }}
        className="fixed inset-0 m-auto max-h-[95dvh] w-[95vw] max-w-[1500px] overflow-auto rounded-2xl border border-white/15 bg-[#101820] p-4 text-white shadow-2xl backdrop:bg-black/90 sm:p-6"
      >

        {selectedImage && (

          <div>

            {/* Preview Header */}

            <div className="mb-4 flex items-center justify-between gap-4">

              <div>

                <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#E3AE68]">

                  Original Sales Screenshot

                </p>

                <h3 className="mt-1 text-sm font-semibold text-white sm:text-lg">

                  {selectedImage.title}

                </h3>

              </div>


              {/* Close Button */}

              <button
                type="button"
                onClick={closeImage}
                aria-label="Close screenshot"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-colors duration-300 hover:bg-[#E3AE68] hover:text-[#101820]"
              >

                <X className="h-5 w-5" />

              </button>

            </div>


            {/* Full Screen Original Screenshot */}

            <div className="flex h-[72dvh] items-center justify-center rounded-lg bg-[#080E14]">

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selectedImage.src}
                alt={selectedImage.title}
                className="max-h-full max-w-full object-contain"
              />

            </div>


            <p className="mt-4 text-center text-xs text-[#AAB8C5]">

              Amazon account personally managed by
              Yasir Aslam.

            </p>

          </div>

        )}

      </dialog>

    </section>
  );
}