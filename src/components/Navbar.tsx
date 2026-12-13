"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

const services = [
  {
    name: "LLC Formation",
    icon: "building",
    items: [
      "Articles of Organization",
      "Employer Identification Number (EIN)",
      "Business Tax Updates",
      "Reseller Certificate / Seller Permit",
      "Lifetime Customer Support",
    ],
  },
  {
    name: "Product Sourcing",
    icon: "package",
    items: [
      "Verified Supplier & Quality Check",
      "Performance Monitoring & Continuous Improvement",
      "Compliance & Documentation",
      "Shipping, Logistics & Incoterms",
      "Production & Quality Control",
      "Sample Testing & Quality Evaluation",
    ],
  },
  {
    name: "Full Service Management",
    icon: "briefcase",
    items: [
      "Product Research",
      "Supplier Sourcing",
      "Branding",
      "Listing Optimization",
      "Advertising PPC",
    ],
  },
  {
    name: "Amazon SEO",
    icon: "search",
    items: [
      "Keyword Research",
      "Competitor Analysis",
    ],
  },
  {
    name: "Allied Services",
    icon: "shield",
    items: [
      "Trademark",
      "Brand Registry",
      "Patent Check & Filing",
      "Benefits",
    ],
  },
];

const menuItems = [
  { name: "Home", link: "/" },
  { name: "Services", link: "/#services" },
  { name: "Client Reviews", link: "/#reviews" },
  { name: "Case Studies", link: "/#portfolio" },
  { name: "Free Audit", link: "/#free-audit" },
  { name: "About Us", link: "/#about" },
];

const whatsappLink = "https://wa.me/923214542449";

function serviceLink(name: string) {
  return (
    "/#" +
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
  );
}

// Custom minimal icons
function Icon({ name }: { name: string }) {
  const paths: Record<string, string> = {
    building:
      "M3 21h18M5 21V7l8-4v18M19 21V11l-6-4M9 9h.01M9 13h.01M9 17h.01M16 14h.01M16 17h.01",
    package:
      "M21 8l-9-5-9 5v8l9 5 9-5V8ZM3 8l9 5 9-5M12 13v8M7.5 5.5l9 5",
    briefcase:
      "M9 6V4h6v2M3 7h18v13H3zM3 12h18M10 12v2h4v-2",
    search:
      "M21 21l-5-5M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0",
    shield:
      "M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11ZM9 12l2 2 4-4",
    down: "m6 9 6 6 6-6",
    right: "m9 6 6 6-6 6",
    left: "m15 6-6 6 6 6",
    arrow: "M7 17 17 7M7 7h10v10",
  };

  return (
    <svg
      className="h-[17px] w-[17px] shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name] || paths.right} />
    </svg>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState("Home");

  const [dropdown, setDropdown] = useState<
    "services" | "contact" | null
  >(null);

  const [activeService, setActiveService] = useState<
    number | null
  >(null);

  const [mobileService, setMobileService] = useState<
    number | null
  >(null);

  const [menuOffset, setMenuOffset] = useState(0);

  const [submenuSide, setSubmenuSide] = useState<
    "left" | "right"
  >("right");

  const [submenuMaxHeight, setSubmenuMaxHeight] =
    useState(400);

  const [submenuTop, setSubmenuTop] = useState(0);

  const navbarRef = useRef<HTMLElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);

  const closeTimer = useRef<
    ReturnType<typeof setTimeout> | null
  >(null);

  const pathname = usePathname();
  const isHomePage = pathname === "/";

  // Navbar scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close navigation on outside click or Escape
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        navbarRef.current &&
        !navbarRef.current.contains(event.target as Node)
      ) {
        setDropdown(null);
        setActiveService(null);
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDropdown(null);
        setActiveService(null);
        setIsOpen(false);
      }
    };

    const handleResize = () => {
      setDropdown(null);
      setActiveService(null);
      setIsOpen(false);
    };

    document.addEventListener(
      "mousedown",
      handleOutsideClick
    );

    document.addEventListener("keydown", handleEscape);
    window.addEventListener("resize", handleResize);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );

      document.removeEventListener(
        "keydown",
        handleEscape
      );

      window.removeEventListener("resize", handleResize);

      if (closeTimer.current) {
        clearTimeout(closeTimer.current);
      }
    };
  }, []);

  const isTransparent = isHomePage && !isScrolled;

  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  // Smooth closing without flickering
  const scheduleClose = () => {
    cancelClose();

    closeTimer.current = setTimeout(() => {
      setDropdown(null);
      setActiveService(null);
    }, 180);
  };

  const closeMenus = (name: string) => {
    cancelClose();
    setActiveMenu(name);
    setDropdown(null);
    setActiveService(null);
    setMobileService(null);
    setIsOpen(false);
  };

  // Keep dropdown inside the screen
  const openServices = () => {
    cancelClose();

    if (servicesRef.current) {
      const rect =
        servicesRef.current.getBoundingClientRect();

      const screenWidth = window.innerWidth;
      const mainWidth = 260;
      const subWidth = 340;
      const gap = 8;
      const margin = 16;

      const totalWidth = mainWidth + subWidth + gap;

      if (
        rect.left + totalWidth <=
        screenWidth - margin
      ) {
        setMenuOffset(0);
        setSubmenuSide("right");
      } else if (
        rect.left - subWidth - gap >= margin &&
        rect.left + mainWidth <= screenWidth - margin
      ) {
        setMenuOffset(0);
        setSubmenuSide("left");
      } else {
        const left = Math.max(
          margin,
          screenWidth - totalWidth - margin
        );

        setMenuOffset(left - rect.left);
        setSubmenuSide("right");
      }
    }

    if (dropdown !== "services") {
      setActiveService(null);
    }

    setDropdown("services");
  };

  // Open submenu at the selected category level
  const activateService = (
    index: number,
    element: HTMLElement
  ) => {
    cancelClose();

    const rect = element.getBoundingClientRect();

    const available =
      window.innerHeight - rect.top - 16;

    // Align with category whenever viewport permits
    const shift = Math.min(0, available - 100);

    setSubmenuTop(shift);

    setSubmenuMaxHeight(
      Math.max(100, available - shift)
    );

    setActiveService(index);
  };

  return (
    <header
      ref={navbarRef}
      className="fixed inset-x-0 top-0 z-50 w-full pt-4"
    >
      <div className="mx-auto w-full max-w-[1600px] px-4">

        {/* Main Navbar */}
        <div
          className={`flex items-center justify-between gap-4 rounded-2xl px-4 py-3 transition-all duration-300 sm:px-6 ${
            isTransparent
              ? "border border-transparent bg-transparent"
              : "border border-white/10 bg-[#0B1F3A]/95 shadow-lg backdrop-blur-md"
          }`}
        >

          {/* Logo and Branding */}
          <Link
            href="/"
            onClick={() => closeMenus("Home")}
            className="flex min-w-0 items-center gap-2"
          >
            <div className="relative h-12 w-12 shrink-0 sm:h-14 sm:w-14">
              <Image
                src="/logo.png"
                alt="Scale My Amazon"
                fill
                sizes="64px"
                className="origin-left scale-[1.6] object-contain"
                priority
              />
            </div>

            <div className="ml-5 flex min-w-0 flex-col">
              <h1 className="text-base font-bold leading-tight text-white sm:text-lg">
                Yasir Aslam
              </h1>

              <p className="text-[10px] font-semibold text-[#FF9900] sm:text-xs">
                Amazon PL Expert | 4+ Years Experience
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden shrink-0 items-center gap-4 xl:flex 2xl:gap-7"
          >
            {menuItems.map((item) =>
              item.name === "Services" ? (

                <div
                  key={item.name}
                  ref={servicesRef}
                  className="relative"
                  onMouseEnter={openServices}
                  onMouseLeave={scheduleClose}
                >

                  {/* Services Trigger */}
                  <button
                    type="button"
                    aria-expanded={
                      dropdown === "services"
                    }
                    aria-controls="desktop-services"
                    onClick={openServices}
                    className={`flex items-center gap-1.5 whitespace-nowrap py-3 text-sm font-medium transition-colors hover:text-[#FF9900] 2xl:text-base ${
                      dropdown === "services" ||
                      activeMenu === "Services"
                        ? "text-[#FF9900]"
                        : "text-white"
                    }`}
                  >
                    Services

                    <span
                      className={`transition-transform duration-200 ${
                        dropdown === "services"
                          ? "rotate-180"
                          : ""
                      }`}
                    >
                      <Icon name="down" />
                    </span>
                  </button>

                  {/* Main Services Flyout */}
                  {dropdown === "services" && (
                    <div
                      id="desktop-services"
                      style={{ left: menuOffset }}
                      className="absolute top-full z-50 w-[260px] pt-2"
                      onMouseEnter={cancelClose}
                    >
                      <div className="rounded-[14px] border border-[#E8E9EC] bg-white p-2 shadow-[0_12px_40px_rgba(15,23,42,0.14)]">

                        {services.map(
                          (service, index) => (
                            <div
                              key={service.name}
                              className="relative"
                              onMouseEnter={(event) =>
                                activateService(
                                  index,
                                  event.currentTarget
                                )
                              }
                            >

                              {/* Main Category */}
                              <button
                                type="button"
                                aria-expanded={
                                  activeService === index
                                }
                                onFocus={(event) =>
                                  activateService(
                                    index,
                                    event.currentTarget
                                  )
                                }
                                onClick={(event) =>
                                  activateService(
                                    index,
                                    event.currentTarget
                                  )
                                }
                                className={`group flex min-h-[44px] w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-[13px] font-medium leading-snug transition-colors duration-150 ${
                                  activeService === index
                                    ? "bg-[#FFF5EB] text-[#A95516]"
                                    : "text-[#253041] hover:bg-[#F7F8FA]"
                                }`}
                              >

                                {/* Professional Line Icon */}
                                <span
                                  className={
                                    activeService === index
                                      ? "text-[#C66A23]"
                                      : "text-[#667085]"
                                  }
                                >
                                  <Icon
                                    name={service.icon}
                                  />
                                </span>

                                <span className="flex-1">
                                  {service.name}
                                </span>

                                {/* Submenu Direction */}
                                <span
                                  className={`transition-colors ${
                                    activeService === index
                                      ? "text-[#C66A23]"
                                      : "text-[#98A2B3]"
                                  }`}
                                >
                                  <Icon
                                    name={
                                      submenuSide === "right"
                                        ? "right"
                                        : "left"
                                    }
                                  />
                                </span>

                              </button>

                              {/* Independent Side Submenu */}
                              {activeService === index && (
                                <div
                                  style={{
                                    top: submenuTop,
                                  }}
                                  className={`absolute z-50 w-[348px] ${
                                    submenuSide === "right"
                                      ? "left-full pl-2"
                                      : "right-full pr-2"
                                  }`}
                                  onMouseEnter={cancelClose}
                                >

                                  <div
                                    style={{
                                      maxHeight:
                                        submenuMaxHeight,
                                    }}
                                    className="overflow-y-auto rounded-[14px] border border-[#E8E9EC] bg-white p-2 shadow-[0_12px_40px_rgba(15,23,42,0.14)]"
                                  >

                                    {service.items.map(
                                      (subService) => (
                                        <Link
                                          key={subService}
                                          href={serviceLink(
                                            subService
                                          )}
                                          onClick={() =>
                                            closeMenus(
                                              "Services"
                                            )
                                          }
                                          className="group flex min-h-[42px] items-center gap-3 rounded-lg px-3.5 py-3 text-[13px] font-medium leading-relaxed text-[#344054] transition-colors duration-150 hover:bg-[#FFF5EB] hover:text-[#A95516]"
                                        >

                                          <span className="flex-1">
                                            {subService}
                                          </span>

                                          <span className="text-[#98A2B3] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#C66A23]">
                                            <Icon name="arrow" />
                                          </span>

                                        </Link>
                                      )
                                    )}

                                  </div>

                                </div>
                              )}

                            </div>
                          )
                        )}

                      </div>
                    </div>
                  )}

                </div>

              ) : (

                /* Main Navigation Links */
                <Link
                  key={item.name}
                  href={item.link}
                  onClick={() =>
                    closeMenus(item.name)
                  }
                  className={`whitespace-nowrap text-sm font-medium transition-colors hover:text-[#FF9900] 2xl:text-base ${
                    activeMenu === item.name
                      ? "text-[#FF9900]"
                      : "text-white"
                  }`}
                >
                  {item.name}
                </Link>

              )
            )}

            {/* Contact Us */}
            <div
              className="relative"
              onMouseEnter={() => {
                cancelClose();
                setActiveService(null);
                setDropdown("contact");
              }}
              onMouseLeave={scheduleClose}
            >
              <button
                type="button"
                aria-expanded={dropdown === "contact"}
                aria-controls="desktop-contact"
                onClick={() => {
                  cancelClose();
                  setDropdown("contact");
                }}
                className="flex items-center gap-3 whitespace-nowrap rounded-xl bg-gradient-to-r from-[#FF9900] to-[#FF6500] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_6px_20px_#FF990025] transition hover:brightness-110 2xl:text-base"
              >
                Contact Us

                <span
                  className={`transition-transform duration-200 ${
                    dropdown === "contact"
                      ? "rotate-180"
                      : ""
                  }`}
                >
                  <Icon name="down" />
                </span>
              </button>

              {/* Contact Flyout */}
              {dropdown === "contact" && (
                <div
                  id="desktop-contact"
                  className="absolute right-0 top-full z-50 w-[220px] pt-2"
                  onMouseEnter={cancelClose}
                >
                  <div className="rounded-[14px] border border-[#E8E9EC] bg-white p-2 shadow-[0_12px_40px_rgba(15,23,42,0.14)]">

                    <Link
                      href="/#contact"
                      onClick={() =>
                        closeMenus("Contact Us")
                      }
                      className="block rounded-lg px-4 py-3 text-[13px] font-medium text-[#253041] transition hover:bg-[#FFF5EB] hover:text-[#A95516]"
                    >
                      Contact Form
                    </Link>

                    <a
                      href={whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        closeMenus("Contact Us")
                      }
                      className="flex items-center justify-between rounded-lg px-4 py-3 text-[13px] font-medium text-[#253041] transition hover:bg-[#FFF5EB] hover:text-[#A95516]"
                    >
                      Chat on WhatsApp
                      <Icon name="arrow" />
                    </a>

                  </div>
                </div>
              )}

            </div>

          </nav>

          {/* Mobile Navigation Button */}
          <button
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            onClick={() => {
              cancelClose();
              setIsOpen(!isOpen);
              setDropdown(null);
              setMobileService(null);
            }}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white xl:hidden"
          >
            {isOpen ? (
              <span className="text-3xl">×</span>
            ) : (
              <span className="text-2xl">☰</span>
            )}
          </button>

        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div
            id="mobile-navigation"
            className="mt-2 max-h-[75dvh] overflow-y-auto rounded-2xl border border-[#E8E9EC] bg-white p-3 shadow-xl xl:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col gap-1"
            >

              {menuItems.map((item) =>
                item.name === "Services" ? (
                  <div key={item.name}>

                    {/* Mobile Services Trigger */}
                    <button
                      type="button"
                      aria-expanded={
                        dropdown === "services"
                      }
                      onClick={() => {
                        setDropdown(
                          dropdown === "services"
                            ? null
                            : "services"
                        );
                        setMobileService(null);
                      }}
                      className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-sm font-medium text-[#253041] hover:bg-[#FFF5EB]"
                    >
                      Services

                      <span
                        className={`transition-transform ${
                          dropdown === "services"
                            ? "rotate-180"
                            : ""
                        }`}
                      >
                        <Icon name="down" />
                      </span>
                    </button>

                    {/* Mobile Service Categories */}
                    {dropdown === "services" && (
                      <div className="my-2 space-y-1 border-l border-[#E8E9EC] pl-3">

                        {services.map(
                          (service, index) => (
                            <div key={service.name}>

                              <button
                                type="button"
                                aria-expanded={
                                  mobileService === index
                                }
                                onClick={() =>
                                  setMobileService(
                                    mobileService === index
                                      ? null
                                      : index
                                  )
                                }
                                className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-[13px] font-medium transition ${
                                  mobileService === index
                                    ? "bg-[#FFF5EB] text-[#A95516]"
                                    : "text-[#344054] hover:bg-[#F7F8FA]"
                                }`}
                              >
                                <Icon name={service.icon} />

                                <span className="flex-1">
                                  {service.name}
                                </span>

                                <Icon name="down" />
                              </button>

                              {mobileService === index && (
                                <div className="my-1 space-y-1 border-l border-[#E8E9EC] pl-4">

                                  {service.items.map(
                                    (subService) => (
                                      <Link
                                        key={subService}
                                        href={serviceLink(
                                          subService
                                        )}
                                        onClick={() =>
                                          closeMenus(
                                            "Services"
                                          )
                                        }
                                        className="block rounded-lg px-3 py-2.5 text-[13px] leading-relaxed text-[#475467] transition hover:bg-[#FFF5EB] hover:text-[#A95516]"
                                      >
                                        {subService}
                                      </Link>
                                    )
                                  )}

                                </div>
                              )}

                            </div>
                          )
                        )}

                        <Link
                          href="/#services"
                          onClick={() =>
                            closeMenus("Services")
                          }
                          className="block px-3 py-3 text-[13px] font-semibold text-[#A95516]"
                        >
                          View All Services
                        </Link>

                      </div>
                    )}

                  </div>
                ) : (
                  <Link
                    key={item.name}
                    href={item.link}
                    onClick={() =>
                      closeMenus(item.name)
                    }
                    className={`rounded-lg px-4 py-3 text-sm font-medium transition hover:bg-[#FFF5EB] ${
                      activeMenu === item.name
                        ? "text-[#A95516]"
                        : "text-[#253041]"
                    }`}
                  >
                    {item.name}
                  </Link>
                )
              )}

              {/* Mobile Contact Us */}
              <Link
                href="/#contact"
                onClick={() =>
                  closeMenus("Contact Us")
                }
                className="mt-3 rounded-xl bg-gradient-to-r from-[#FF9900] to-[#FF6500] px-5 py-3 text-center text-sm font-semibold text-white"
              >
                Contact Us
              </Link>

              {/* Mobile WhatsApp Link */}
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  closeMenus("Contact Us")
                }
                className="mt-1 rounded-xl border border-[#E8E9EC] px-5 py-3 text-center text-sm font-medium text-[#253041] transition hover:bg-[#FFF5EB]"
              >
                Chat on WhatsApp
              </a>

            </nav>
          </div>
        )}

      </div>
    </header>
  );
}