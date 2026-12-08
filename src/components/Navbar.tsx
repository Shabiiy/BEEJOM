"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag, Menu, X } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/site";
import { useCart } from "./CartContext";
import { trackCtaClick } from "@/lib/analytics";
import { useReducedMotion } from "./SmoothScrollProvider";
import { BeejomLogo } from "./BeejomLogo";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { totalCount, openCart } = useCart();
  const reducedMotion = useReducedMotion();

  const [scrolledPastHero, setScrolledPastHero] = useState(!isHome);
  const [heroExpanded, setHeroExpanded] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastYRef = useRef(0);
  const dropdownTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
    setHidden(false);
    if (!isHome) {
      setScrolledPastHero(true);
      setHeroExpanded(false);
    } else {
      const threshold =
        window.innerWidth < 768
          ? Math.max(260, Math.round(window.innerHeight * 0.62) - 68)
          : 760;
      setScrolledPastHero(window.scrollY > threshold);
    }
  }, [pathname, isHome]);

  useEffect(() => {
    const onHeroProgress = (e: Event) => {
      const detail = (e as CustomEvent<{ progress: number }>).detail;
      setHeroExpanded(detail.progress > 0.38);
    };
    window.addEventListener("beejom:hero-progress", onHeroProgress);
    return () => window.removeEventListener("beejom:hero-progress", onHeroProgress);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const heroThreshold = isHome
        ? window.innerWidth < 768
          ? Math.max(260, Math.round(window.innerHeight * 0.62) - 68)
          : 820
        : 72;
      const past = y > heroThreshold;
      setScrolledPastHero(past);

      if (mobileOpen) {
        setHidden(false);
        lastYRef.current = y;
        return;
      }

      if (y > heroThreshold + 60) {
        if (y > lastYRef.current + 8) {
          setHidden(true);
          setOpenDropdown(null);
        } else if (y < lastYRef.current - 6) {
          setHidden(false);
        }
      } else {
        setHidden(false);
      }
      lastYRef.current = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome, mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isOverHeroPhoto = isHome && !scrolledPastHero;
  const navTextLight = isOverHeroPhoto && (heroExpanded || reducedMotion);
  const showBlurredBar = !isOverHeroPhoto;

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleOpenDropdown = (label: string) => {
    if (dropdownTimerRef.current) clearTimeout(dropdownTimerRef.current);
    setOpenDropdown(label);
  };

  const handleCloseDropdown = () => {
    dropdownTimerRef.current = setTimeout(() => setOpenDropdown(null), 120);
  };

  return (
    <>
      <nav
        aria-label="Primary navigation"
        className={`fixed left-0 right-0 top-0 z-40 transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
          hidden ? "-translate-y-full" : "translate-y-0"
        } ${
          showBlurredBar
            ? "bg-[#F6F0E4]/92 backdrop-blur-md shadow-[0_1px_12px_rgba(42,29,16,0.08)]"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-2.5 md:px-10 lg:px-14 lg:py-3">
          <Link
            href="/"
            aria-label="Beejom home"
            className="inline-flex min-h-[44px] items-center transition-opacity duration-300 hover:opacity-90"
          >
            <BeejomLogo
              variant={navTextLight ? "light" : "dark"}
              className="h-[48px] w-auto md:h-[54px]"
            />
          </Link>

          {/* Desktop links */}
          <div
            className={`hidden items-center gap-7 text-[15px] lg:flex xl:gap-[34px] ${
              navTextLight ? "text-white" : "text-[#40342D]"
            }`}
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              const hasChildren = Boolean(item.children?.length);
              const isDropOpen = openDropdown === item.label;

              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => hasChildren && handleOpenDropdown(item.label)}
                  onMouseLeave={() => hasChildren && handleCloseDropdown()}
                >
                  <div className="flex items-center gap-1">
                    <Link
                      href={item.href}
                      onFocus={() => hasChildren && handleOpenDropdown(item.label)}
                      onKeyDown={(e) => {
                        if (e.key === "Escape") setOpenDropdown(null);
                      }}
                      className="relative inline-flex min-h-[44px] items-center py-1 transition-opacity hover:opacity-80"
                    >
                      <span>{item.label}</span>
                      {hasChildren && (
                        <span aria-hidden="true" className="ml-1 text-[11px] opacity-80">
                          ▾
                        </span>
                      )}
                      {active && (
                        <motion.span
                          layoutId="nav-active-underline"
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute bottom-1.5 left-0 right-0 h-[2px] bg-[#D7A62A]"
                        />
                      )}
                    </Link>
                  </div>

                  <AnimatePresence>
                    {hasChildren && isDropOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        onMouseEnter={() => handleOpenDropdown(item.label)}
                        onMouseLeave={handleCloseDropdown}
                        role="menu"
                        className="absolute left-0 top-full mt-1 w-72 rounded-[6px] border border-[#B9AD94]/60 bg-[#FBF7EE] p-2 text-[#40342D] shadow-[0_14px_34px_rgba(42,29,16,0.14)]"
                      >
                        {item.children!.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            role="menuitem"
                            onClick={() => setOpenDropdown(null)}
                            className="block rounded-[4px] px-3 py-2.5 transition-colors hover:bg-[#EDE4D0]/70"
                          >
                            <div className="font-serif text-[19px] font-medium leading-tight text-[#2F4728]">
                              {sub.label}
                            </div>
                            {sub.description && (
                              <div className="mt-0.5 text-[12px] text-[#40342D]/75">
                                {sub.description}
                              </div>
                            )}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            {(totalCount > 0 || pathname.startsWith("/store")) && (
              <button
                type="button"
                onClick={openCart}
                aria-label={`Open shopping basket (${totalCount} items)`}
                className={`relative inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border transition-colors ${
                  navTextLight
                    ? "border-white/40 text-white hover:bg-white/10"
                    : "border-[#B9AD94] text-[#2F4728] hover:bg-[#EDE4D0]"
                }`}
              >
                <ShoppingBag className="h-[18px] w-[18px]" />
                {totalCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#D7A62A] px-1 text-[11px] font-semibold text-[#2A1D10]">
                    {totalCount}
                  </span>
                )}
              </button>
            )}

            <Link
              href="/visit"
              onClick={() => trackCtaClick({ event: "Visit", label: "Navbar Plan a Visit", href: "/visit" })}
              className={`group hidden min-h-[44px] items-center gap-2 rounded-full px-[20px] text-[15px] font-semibold transition-all duration-300 sm:inline-flex ${
                navTextLight
                  ? "bg-[#F6F0E4] text-[#2F4728] hover:bg-[#EDE4D0]"
                  : "bg-[#2F4728] text-white hover:bg-[#24381E]"
              }`}
            >
              <span>Plan a Visit</span>
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full lg:hidden ${
                navTextLight ? "text-white" : "text-[#2F4728]"
              }`}
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </nav>

      {/* Full-screen Ivory Mobile Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[#F6F0E4] px-6 py-5 text-[#40342D] lg:hidden"
          >
            <div className="flex items-center justify-between">
              <Link
                href="/"
                aria-label="Beejom home"
                onClick={() => setMobileOpen(false)}
                className="inline-flex min-h-[44px] items-center"
              >
                <BeejomLogo variant="dark" className="h-[50px] w-auto" />
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#B9AD94] text-[#2F4728]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="my-8 flex flex-col gap-2">
              {NAV_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.href}
                  initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: reducedMotion ? 0 : 0.04 * idx,
                    duration: 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="border-b border-[#B9AD94]/40 pb-3"
                >
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[44px] items-center justify-between font-serif text-[34px] font-medium ${
                      isActive(item.href) ? "text-[#B56545]" : "text-[#2F4728]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span aria-hidden="true" className="text-[20px]">→</span>
                  </Link>
                  {item.children && (
                    <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 pl-1">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setMobileOpen(false)}
                          className="inline-flex min-h-[44px] items-center text-[14px] text-[#40342D]/85 underline decoration-[#B9AD94] underline-offset-4"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            <div className="flex flex-col gap-3 pb-4">
              <Link
                href="/visit"
                onClick={() => {
                  trackCtaClick({ event: "Visit", label: "Mobile Overlay Plan a Visit", href: "/visit" });
                  setMobileOpen(false);
                }}
                className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#D7A62A] px-6 text-[16px] font-semibold text-[#2A1D10]"
              >
                Plan a Visit →
              </Link>
              <p className="text-center text-[13px] text-[#40342D]/70">{SITE_CONFIG.tagline}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
