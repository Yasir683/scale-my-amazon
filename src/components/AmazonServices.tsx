"use client";

import {
  Search,
  Package,
  Rocket,
  FileText,
  TrendingUp,
  LayoutDashboard,
  ScanSearch,
  ShieldCheck,
  Store,
  Target,
  Boxes,
  Activity,
} from "lucide-react";

import FadeIn from "@/components/animations/FadeIn";


const services = [
  {
    id: "product-research",
    title: "Product Research & Hunting",
    description:
      "Identifying profitable products through market trends, demand validation, competition analysis and profitability research.",
    icon: Search,
  },
  {
    id: "supplier-sourcing",
    title: "Product Sourcing",
    description:
      "Reliable supplier sourcing, price negotiation, sample evaluation, quality control and logistics coordination.",
    icon: Package,
  },
  {
    id: "private-label-launch",
    title: "Private Label Launch",
    description:
      "Complete brand launch planning, product validation, branding, market positioning and launch execution.",
    icon: Rocket,
  },
  {
    id: "listing-optimization",
    title: "Listing Optimization",
    description:
      "Conversion-focused titles, bullet points, descriptions, backend keywords and listing content optimization.",
    icon: FileText,
  },
  {
    id: "advertising-ppc",
    title: "Amazon PPC Management",
    description:
      "Strategic campaign creation, bid optimization, keyword targeting, ACOS control and advertising performance improvement.",
    icon: TrendingUp,
  },
  {
    id: "seller-central-management",
    title: "Seller Central Management",
    description:
      "Complete account operations, performance monitoring, sales reporting, catalog management and strategic optimization.",
    icon: LayoutDashboard,
  },
  {
    id: "keyword-research",
    title: "Amazon SEO",
    description:
      "Advanced keyword research, search term optimization and organic visibility strategies to improve product discoverability.",
    icon: ScanSearch,
  },
  {
    id: "brand-registry",
    title: "Brand Registry Support",
    description:
      "Amazon Brand Registry assistance, enrollment guidance, brand protection and access to brand-building features.",
    icon: ShieldCheck,
  },
  {
    id: "amazon-store-design",
    title: "A+ Content & Storefront",
    description:
      "Professional A+ content, listing image strategy and Amazon storefront design focused on brand identity and conversions.",
    icon: Store,
  },
  {
    id: "competitor-analysis",
    title: "Competitor Analysis",
    description:
      "Detailed competitor research, pricing analysis, market positioning, keyword gaps and growth opportunities.",
    icon: Target,
  },
  {
    id: "inventory-management",
    title: "Inventory Management",
    description:
      "Inventory forecasting, stock monitoring, restock planning and FBA inventory performance optimization.",
    icon: Boxes,
  },
  {
    id: "account-health-management",
    title: "Account Health Management",
    description:
      "Account health monitoring, compliance guidance, listing issue resolution and seller performance support.",
    icon: Activity,
  },
];


export default function AmazonServices() {
  return (
    <section
      id="services"
      className="relative isolate flex min-h-[100svh] w-full flex-col justify-center overflow-hidden bg-[#F1F4F7] pb-6 pt-[108px]"
    >

      {/* Premium Background Effects */}

      <div className="pointer-events-none absolute -right-40 -top-40 h-[400px] w-[400px] rounded-full bg-[#B9CADB]/30 blur-[110px]" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-white/80 blur-[100px]" />


      {/* Subtle Background Grid */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(#354C63 1px, transparent 1px), linear-gradient(90deg, #354C63 1px, transparent 1px)",
          backgroundSize: "45px 45px",
        }}
      />


      {/* Main Container */}

      <div className="relative mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10">


        {/* Section Heading */}

        <FadeIn direction="up" delay={0.1}>

          <div className="text-center">

            <div className="flex items-center justify-center gap-3">

              <span className="h-px w-8 bg-[#C77A28]/70" />

              <span className="relative flex h-1.5 w-1.5">

                <span className="absolute inline-flex h-full w-full rounded-full bg-[#C77A28] opacity-60 motion-safe:animate-ping" />

                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#C77A28]" />

              </span>

              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A85B15]">

                What I Do

              </p>

              <span className="h-px w-8 bg-[#C77A28]/70" />

            </div>


            <h2 className="mt-2 text-balance text-[clamp(26px,4.8svh,38px)] font-semibold leading-tight tracking-tight text-[#182536]">

              End-to-End Amazon{" "}

              <span className="text-[#A85B15]">

                Solutions.

              </span>

            </h2>


            <p className="mx-auto mt-2 max-w-2xl text-[13px] leading-relaxed text-[#64748B]">

              From product discovery to brand growth — complete
              Amazon business management.

            </p>

          </div>

        </FadeIn>


        {/* Modern Services Grid */}

        <div className="mt-[clamp(14px,3svh,24px)] grid auto-rows-fr gap-3 sm:grid-cols-2 lg:grid-cols-4">


          {services.map((service, index) => {

            const Icon = service.icon;

            return (

              <div
                id={service.id}
                key={service.id}
                className="scroll-mt-28"
              >

                <FadeIn
                  direction="up"
                  delay={0.1 + index * 0.055}
                >

                  <article className="group relative flex min-h-[145px] flex-col overflow-hidden rounded-xl border border-[#DFE5EB] bg-white p-4 shadow-[0_3px_12px_rgba(24,37,54,0.03)] transition-all duration-300 motion-safe:hover:-translate-y-1 hover:border-[#C77A28]/50 hover:shadow-[0_10px_25px_rgba(24,37,54,0.08)]">


                    {/* Animated Top Accent Line */}

                    <div className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#A85B15] to-[#E6B67D] transition-transform duration-500 group-hover:scale-x-100" />


                    {/* Icon & Service Number */}

                    <div className="flex items-center justify-between">


                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E5EAF0] bg-[#F1F4F7] text-[#354C63] transition-all duration-300 group-hover:border-[#182536] group-hover:bg-[#182536] group-hover:text-white">

                        <Icon
                          className="h-[18px] w-[18px] transition-transform duration-300 motion-safe:group-hover:scale-110"
                          strokeWidth={1.7}
                          aria-hidden="true"
                        />

                      </div>


                      <span className="text-[10px] font-medium tracking-wider text-[#98A5B3] transition-colors duration-300 group-hover:text-[#A85B15]">

                        {String(index + 1).padStart(2, "0")}

                      </span>

                    </div>


                    {/* Service Title */}

                    <h3 className="mt-2.5 text-[14px] font-semibold leading-snug tracking-tight text-[#182536] transition-colors duration-300 group-hover:text-[#A85B15]">

                      {service.title}

                    </h3>


                    {/* Service Description */}

                    <p className="mt-1.5 text-[12px] leading-[1.65] text-[#64748B]">

                      {service.description}

                    </p>


                    {/* Decorative Bottom Line */}

                    <div className="mt-auto pt-3">

                      <div className="h-px w-5 bg-[#D7DEE6] transition-all duration-500 group-hover:w-10 group-hover:bg-[#C77A28]" />

                    </div>


                  </article>

                </FadeIn>

              </div>

            );

          })}


        </div>


        {/* Professional Bottom Tagline */}

        <FadeIn delay={0.8}>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-2">

            <ShieldCheck
              className="h-4 w-4 text-[#A85B15]"
              strokeWidth={1.6}
              aria-hidden="true"
            />

            <span className="text-[10px] font-medium tracking-wide text-[#526476]">

              Strategic Planning

            </span>

            <span className="h-1 w-1 rounded-full bg-[#C77A28]" />

            <span className="text-[10px] font-medium tracking-wide text-[#526476]">

              Professional Execution

            </span>

            <span className="h-1 w-1 rounded-full bg-[#C77A28]" />

            <span className="text-[10px] font-medium tracking-wide text-[#526476]">

              Sustainable Growth

            </span>

          </div>

        </FadeIn>


      </div>


      {/* Section Bottom Divider */}

      <div className="absolute inset-x-0 bottom-0 h-px bg-[#DFE5EB]" />

    </section>
  );
}