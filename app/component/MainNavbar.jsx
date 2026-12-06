"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export default function MainNavbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`w-full fixed top-0 left-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-blue-950/10 shadow-md"
          : "bg-white border-slate-200/80 shadow-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex justify-between items-center gap-4">
        {/* BRAND: Logo + School Name */}
        <Link href="/" className="flex items-center gap-3 min-w-0 group">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="relative w-10 h-10 md:w-11 md:h-11 flex-shrink-0 rounded-xl bg-blue-50 p-1 ring-1 ring-blue-950/10"
          >
            <Image
              src="/images/henmat-logo.png"
              alt="Henmat International School Logo"
              fill
              className="object-contain p-0.5 rounded-lg"
              priority
              sizes="(max-width: 768px) 40px, 44px"
            />
          </motion.div>

          <span className="font-extrabold text-blue-950 leading-tight truncate">
            <span className="hidden lg:block text-xl tracking-tight group-hover:text-blue-800 transition-colors">
              Henmat International School
            </span>
            <span className="block lg:hidden text-base sm:text-lg tracking-tight group-hover:text-blue-800 transition-colors">
              Henmat International
            </span>
          </span>
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-6 lg:gap-7 text-sm lg:text-base font-semibold text-slate-700">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-1 transition-colors ${
                  isActive
                    ? "text-blue-950"
                    : "text-slate-700 hover:text-blue-700"
                }`}
              >
                <span>{link.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="activeNavUnderline"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-amber-500"
                  />
                )}
              </Link>
            );
          })}

          {/* PORTAL / LOGIN BUTTON */}
          <motion.div whileHover={{ scale: 1.03, y: -1 }} whileTap={{ scale: 0.97 }}>
            <Link
              href="/login"
              className="px-5 py-2.5 text-sm font-bold text-slate-950 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 rounded-full transition-colors shadow-md shadow-amber-500/20"
            >
              Portal
            </Link>
          </motion.div>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl text-blue-950 hover:bg-blue-50 transition focus:outline-none"
          aria-label="Toggle Menu"
          aria-expanded={open}
        >
          <span className="text-xl font-bold leading-none">
            {open ? "✕" : "☰"}
          </span>
        </button>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden bg-white border-t border-slate-100 shadow-xl overflow-hidden"
          >
            <div className="px-6 py-5 space-y-3 text-base font-semibold text-slate-800">
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname?.startsWith(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`block py-2 px-3 rounded-xl transition-colors ${
                      isActive
                        ? "bg-blue-50 text-blue-950 font-bold border-l-4 border-amber-500"
                        : "hover:bg-slate-50 hover:text-blue-700"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <div className="pt-2">
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="block w-full text-center px-4 py-3 font-bold text-slate-950 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 rounded-full transition shadow-md"
                >
                  Portal Login &rarr;
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}