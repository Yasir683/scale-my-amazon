"use client";

import Image from "next/image";

import {
  Quote,
  Globe,
  MessageSquareQuote,
} from "lucide-react";

import FadeIn from "@/components/animations/FadeIn";


/* Original Client Reviews */

const reviews = [
  {
    text: "Yasir completely turned around our bleeding PPC campaigns. Our ACoS dropped from 42% down to 15.2% within just two months. His knowledge of Amazon keyword mapping is phenomenal.",
    name: "Thomas H.",
    role: "FBA Private Label Owner (UK Store)",
    marketplace: "United Kingdom",
    image: "/review-1.png",
  },

  {
    text: "Incredible attention to detail. He discovered a low-competition product angle that generated over $60k in our very first quarter. Best VA decision we have ever made for our brand.",
    name: "Alaina M.",
    role: "CEO, Elevate Brands LLC (US Store)",
    marketplace: "United States",
    image: "/review-2.png",
  },

  {
    text: "Managing an enterprise Seller Central account is stressful, but Yasir handles everything flawlessly from shipment mapping to listing audits. Highly reliable and great communication!",
    name: "David K.",
    role: "Operations Lead, Nexus Goods (Germany)",
    marketplace: "Germany",
    image: "/review-3.png",
  },
];


export default function Reviews() {
  return (
    <section
      id="reviews"
      className="relative isolate flex min-h-[100svh] w-full flex-col justify-center overflow-hidden bg-[#E7DFD6] pb-8 pt-[108px]"
    >

      {/* Premium Background Gradient */}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#EDE6DF] via-[#E7DFD6] to-[#DCD0C3]" />


      {/* Soft Background Lighting */}

      <div className="pointer-events-none absolute -left-32 -top-40 h-[400px] w-[400px] rounded-full bg-white/50 blur-[110px]" />

      <div className="pointer-events-none absolute -bottom-40 -right-40 h-[400px] w-[400px] rounded-full bg-[#B89B7D]/15 blur-[110px]" />


      {/* Minimal Decorative Circles */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 top-1/2 hidden h-[420px] w-[420px] -translate-y-1/2 lg:block"
      >

        {[220, 260, 300, 340, 380, 420].map(
          (size) => (

            <div
              key={size}
              style={{
                width: size,
                height: size,
              }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#98704C]/10"
            />

          )
        )}

      </div>


      {/* Main Container */}

      <div className="relative mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10">


        {/* Section Heading */}

        <FadeIn direction="down">

          <div className="text-center">

            {/* Small Professional Heading */}

            <div className="flex items-center justify-center gap-3">

              <span className="h-px w-8 bg-[#98704C]/60" />

              <span className="relative flex h-1.5 w-1.5">

                <span className="absolute h-full w-full rounded-full bg-[#98704C] opacity-60 motion-safe:animate-ping" />

                <span className="relative h-1.5 w-1.5 rounded-full bg-[#98704C]" />

              </span>

              <p className="text-[10px] font-semibold uppercase tracking-[0.23em] text-[#79583D]">

                Client Testimonials

              </p>

              <span className="h-px w-8 bg-[#98704C]/60" />

            </div>


            {/* Main Heading */}

            <h2 className="mt-3 text-balance text-[clamp(26px,4.8svh,40px)] font-semibold leading-tight tracking-tight text-[#292C30]">

              Trusted by Brands.{" "}

              <span className="text-[#98704C]">

                Backed by Results.

              </span>

            </h2>


            {/* Short Description */}

            <p className="mx-auto mt-3 max-w-[650px] text-sm leading-relaxed text-[#6D6761]">

              What Amazon brand owners say about
              their experience working with me.

            </p>

          </div>

        </FadeIn>


        {/* Modern Testimonial Cards */}

        <div className="mt-[clamp(20px,4svh,36px)] grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">

          {reviews.map((review, index) => (

            <FadeIn
              key={review.name}
              direction="up"
              delay={0.15 + index * 0.12}
            >

              <figure className="group relative flex h-full min-h-[310px] flex-col overflow-hidden rounded-2xl border border-[#D8CBBE] bg-[#FFFDFA] p-5 shadow-[0_8px_25px_rgba(70,50,30,0.04)] transition-all duration-500 motion-safe:hover:-translate-y-1.5 hover:border-[#98704C]/50 hover:shadow-[0_15px_35px_rgba(70,50,30,0.10)] sm:p-6">


                {/* Animated Top Accent */}

                <div className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#98704C] to-[#D2B89D] transition-transform duration-500 group-hover:scale-x-100" />


                {/* Quote Icon & Review Number */}

                <div className="flex items-center justify-between">

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E7DFD6] bg-[#F2EBE3] text-[#98704C] transition-all duration-300 group-hover:border-[#98704C] group-hover:bg-[#98704C] group-hover:text-white">

                    <Quote
                      className="h-5 w-5 transition-transform duration-300 motion-safe:group-hover:scale-110"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />

                  </div>


                  <span className="text-xs font-medium tracking-[0.15em] text-[#98704C]">

                    {String(index + 1).padStart(2, "0")}

                  </span>

                </div>


                {/* Original Client Review */}

                <blockquote className="mt-5 flex-1 text-[13px] italic leading-[1.9] text-[#484747]">

                  &ldquo;{review.text}&rdquo;

                </blockquote>


                {/* Elegant Divider */}

                <div className="my-5 h-px w-full bg-[#E5DDD3]" />


                {/* Client Information */}

                <figcaption>


                  <div className="flex items-center gap-3">


                    {/* Original Client Profile Image */}

                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-[#C9AB8C] bg-[#E7DFD6]">

                      <Image
                        src={review.image}
                        alt={review.name}
                        fill
                        sizes="48px"
                        className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-110"
                      />

                    </div>


                    {/* Name & Designation */}

                    <div className="min-w-0 flex-1">

                      <p className="text-sm font-semibold tracking-tight text-[#292C30]">

                        {review.name}

                      </p>

                      <p className="mt-1 text-[11px] font-medium leading-relaxed text-[#79583D]">

                        {review.role}

                      </p>

                    </div>

                  </div>


                  {/* Client Marketplace */}

                  <div className="mt-4 flex items-center gap-2 border-t border-[#EDE6DE] pt-3">

                    <Globe
                      className="h-3.5 w-3.5 text-[#98704C]"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />

                    <span className="text-[11px] font-medium text-[#6D6761]">

                      {review.marketplace}

                    </span>

                  </div>


                </figcaption>


              </figure>

            </FadeIn>

          ))}

        </div>


        {/* Professional Bottom Statement */}

        <FadeIn delay={0.6}>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-2">

            <MessageSquareQuote
              className="h-4 w-4 text-[#98704C]"
              strokeWidth={1.6}
              aria-hidden="true"
            />

            <span className="text-[10px] font-medium uppercase tracking-wider text-[#79583D]">

              Professionalism

            </span>

            <span className="h-1 w-1 rounded-full bg-[#B89B7D]" />

            <span className="text-[10px] font-medium uppercase tracking-wider text-[#79583D]">

              Trust

            </span>

            <span className="h-1 w-1 rounded-full bg-[#B89B7D]" />

            <span className="text-[10px] font-medium uppercase tracking-wider text-[#79583D]">

              Long-Term Relationships

            </span>

          </div>

        </FadeIn>


      </div>


      {/* Bottom Section Divider */}

      <div className="absolute inset-x-0 bottom-0 h-px bg-[#CDBEAD]" />

    </section>
  );
}