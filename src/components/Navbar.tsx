"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag, Menu, X, ChevronDown } from "lucide-react";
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
  const hiddenRef = useRef(false);
  const dropdownTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    hiddenRef.current = hidden;
    if (hidden) {
      if (dropdownTimerRef.current) clearTimeout(dropdownTimerRef.current);
      setOpenDropdown(null);
    }
  }, [hidden]);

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
      const expanded = detail.progress > 0.38;
      setHeroExpanded((prev) => (prev === expanded ? prev : expanded));
    };
    window.addEventListener("beejom:hero-progress", onHeroProgress);
    return () => window.removeEventListener("beejom:hero-progress", onHeroProgress);
  }, []);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const y = window.scrollY;
      const heroThreshold = isHome
        ? window.innerWidth < 768
          ? Math.max(260, Math.round(window.innerHeight * 0.62) - 68)
          : 820
        : 72;
      const past = y > heroThreshold;
      setScrolledPastHero((prev) => (prev === past ? prev : past));

      if (mobileOpen) {
        setHidden((prev) => (prev ? false : prev));
        lastYRef.current = y;
        return;
      }

      if (y > heroThreshold + 60) {
        if (y > lastYRef.current + 10) {
          hiddenRef.current = true;
          setHidden((prev) => (prev ? prev : true));
          setOpenDropdown((prev) => (prev === null ? prev : null));
        } else if (y < lastYRef.current - 8) {
          hiddenRef.current = false;
          setHidden((prev) => (prev ? false : prev));
        }
      } else {
        hiddenRef.current = false;
        setHidden((prev) => (prev ? false : prev));
      }
      if (Math.abs(y - lastYRef.current) > 12) {
        setOpenDropdown((prev) => (prev === null ? prev : null));
      }
      lastYRef.current = y;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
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
    if (hiddenRef.current) return;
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
        className={`pointer-events-none fixed left-0 right-0 top-0 z-40 flex justify-center transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] ${
          hidden ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div
          className={`pointer-events-auto flex w-full items-center justify-between transition-[max-width,margin,padding,background-color,box-shadow,border-radius,border-color] duration-300 ease-[cubic-bezier(.22,1,.36,1)] ${
            showBlurredBar
              ? "mx-3 mt-3 max-w-[1380px] rounded-full border border-[#2A1D10]/10 bg-[#FBF7EE]/96 px-4 py-1.5 shadow-[0_10px_30px_rgba(42,29,16,0.08)] md:mx-6 md:px-6 lg:mx-8 lg:px-7"
              : "mx-auto max-w-[1440px] border border-transparent bg-transparent px-5 py-3 md:px-10 lg:px-14 lg:py-4"
          }`}
        >
          <Link
            href="/"
            aria-label="Beejom home"
            className="inline-flex min-h-[44px] items-center transition-opacity duration-300 hover:opacity-85"
          >
            <BeejomLogo
              variant={navTextLight ? "light" : "dark"}
              className={`w-auto transition-[height] duration-300 ${
                showBlurredBar ? "h-[42px] md:h-[46px]" : "h-[48px] md:h-[54px]"
              }`}
            />
          </Link>

          {/* Desktop links — refined editorial tracking */}
          <div
            className={`hidden items-center gap-6 text-[13px] font-medium tracking-[0.045em] lg:flex xl:gap-8 ${
              navTextLight ? "text-white/95" : "text-[#40342D]/90"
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
                  <div className="flex items-center">
                    <Link
                      href={item.href}
                      onFocus={() => hasChildren && handleOpenDropdown(item.label)}
                      onKeyDown={(e) => {
                        if (e.key === "Escape") setOpenDropdown(null);
                      }}
                      className={`relative inline-flex min-h-[40px] items-center gap-1 py-1 transition-colors ${
                        active
                          ? navTextLight
                            ? "text-white"
                            : "text-[#2F4728]"
                          : navTextLight
                            ? "hover:text-[#F0C32A]"
                            : "hover:text-[#2F4728]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {hasChildren && (
                        <ChevronDown
                          aria-hidden="true"
                          className={`h-3.5 w-3.5 opacity-70 transition-transform duration-200 ${
                            isDropOpen ? "rotate-180" : ""
                          }`}
                        />
                      )}
                      {active && (
                        <motion.span
                          layoutId="nav-active-underline"
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute bottom-0.5 left-1/2 h-[3px] w-[18px] -translate-x-1/2 rounded-full bg-[#B56545]"
                        />
                      )}
                    </Link>
                  </div>

                  <AnimatePresence>
                    {hasChildren && isDropOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        onMouseEnter={() => handleOpenDropdown(item.label)}
                        onMouseLeave={handleCloseDropdown}
                        role="menu"
                        className={`absolute left-1/2 top-full mt-5 w-72 -translate-x-1/2 divide-y divide-[#B9AD94]/25 rounded-[14px] border border-[#2A1D10]/10 bg-[#FBF7EE] p-2 text-[#40342D] shadow-[0_18px_42px_rgba(42,29,16,0.14)] before:absolute before:inset-x-0 before:-top-5 before:h-5 before:content-[''] ${
                          hidden ? "pointer-events-none" : ""
                        }`}
                      >
                        {item.children!.map((sub) => {
                          const subActive = pathname === sub.href;
                          return (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              role="menuitem"
                              aria-current={subActive ? "page" : undefined}
                              onClick={() => setOpenDropdown(null)}
                              className={`group/sub flex items-center justify-between rounded-[8px] px-3.5 py-2.5 transition-colors hover:bg-[#EDE4D0]/70 ${
                                subActive ? "bg-[#EDE4D0]/55" : ""
                              }`}
                            >
                              <div className="pr-2">
                                <div className="flex items-center gap-2 font-serif text-[19px] font-medium leading-tight text-[#2F4728]">
                                  {subActive && (
                                    <span
                                      aria-hidden="true"
                                      className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#B56545]"
                                    />
                                  )}
                                  <span>{sub.label}</span>
                                </div>
                                {sub.description && (
                                  <div className="mt-0.5 text-[11.5px] leading-snug text-[#40342D]/72">
                                    {sub.description}
                                  </div>
                                )}
                              </div>
                              <span
                                aria-hidden="true"
                                className={`text-[13px] text-[#B56545] transition-all duration-200 ${
                                  subActive
                                    ? "opacity-90"
                                    : "opacity-0 group-hover/sub:translate-x-0.5 group-hover/sub:opacity-100"
                                }`}
                              >
                                →
                              </span>
                            </Link>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className={`mr-1 hidden h-4 w-[1px] lg:block ${
                navTextLight ? "bg-white/25" : "bg-[#B9AD94]/50"
              }`}
            />

            {(totalCount > 0 || pathname.startsWith("/store")) && (
              <button
                type="button"
                onClick={openCart}
                aria-label={`Open shopping basket (${totalCount} items)`}
                className={`relative inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-full border transition-colors ${
                  navTextLight
                    ? "border-white/35 text-white hover:bg-white/10"
                    : "border-[#2A1D10]/15 text-[#2F4728] hover:bg-[#EDE4D0]"
                }`}
              >
                <ShoppingBag className="h-[16px] w-[16px]" />
                {totalCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4.5 min-w-[18px] items-center justify-center rounded-full bg-[#F0C32A] px-1 text-[10px] font-semibold text-[#2A1D10]">
                    {totalCount}
                  </span>
                )}
              </button>
            )}

            <Link
              href="/visit"
              onClick={() => trackCtaClick({ event: "Visit", label: "Navbar Plan a Visit", href: "/visit" })}
              className={`group hidden min-h-[40px] items-center gap-2 rounded-full px-5 text-[13px] font-medium tracking-[0.04em] transition-all duration-300 sm:inline-flex ${
                navTextLight
                  ? "bg-[#F6F0E4] text-[#2F4728] hover:bg-[#EDE4D0]"
                  : "bg-[#2F4728] text-[#F6F0E4] hover:bg-[#22351C]"
              }`}
            >
              <span>Plan a Visit</span>
              <span aria-hidden="true" className="text-[#F0C32A] transition-transform duration-300 group-hover:translate-x-1">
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
                    className={`flex min-h-[44px] items-center justify-between font-serif text-[34px] font-medium ${isActive(item.href) ? "text-[#B56545]" : "text-[#2F4728]"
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
