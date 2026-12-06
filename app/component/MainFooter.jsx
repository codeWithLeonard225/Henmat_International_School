// app/components/MainFooter.js
"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Academics", href: "/academics" },
  { name: "Admissions", href: "/admissions" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
];

const legalLinks = [
  { name: "Privacy Policy", href: "/policy" },
  { name: "Terms of Use", href: "/terms" },
];

export default function MainFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-blue-950 text-white pt-14 pb-6 shadow-2xl border-t border-white/10 overflow-hidden">
      {/* Subtle Ambient Accent */}
      <div className="absolute -top-24 right-1/4 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-7xl mx-auto px-6"
      >
        {/* Top Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 border-b border-blue-800/70 pb-10">
          {/* Branding */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4 group">
              <div className="relative w-11 h-11 flex-shrink-0 rounded-xl bg-white p-1 shadow-md">
                <Image
                  src="/images/henmat-logo.png"
                  alt="Henmat International School Logo"
                  fill
                  className="object-contain p-0.5 rounded-lg"
                  sizes="44px"
                />
              </div>
              <span className="text-base font-extrabold tracking-wide leading-tight text-white group-hover:text-amber-300 transition-colors">
                Henmat International School
              </span>
            </Link>

            <p className="text-blue-200/85 text-sm mt-3 leading-relaxed">
              Delivering quality education, strong character, innovation, and
              leadership preparation from Primary through Senior Secondary in
              Sierra Leone.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider mb-4 text-amber-400">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1.5 text-blue-100/80 hover:text-amber-400 hover:translate-x-1 transition-all duration-200"
                  >
                    <span className="text-amber-400/70 text-xs">&rsaquo;</span>
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider mb-4 text-amber-400">
              Contact Us
            </h3>
            <address className="not-italic text-blue-100/85 space-y-2.5 text-sm">
              <p>📍 Freetown, Sierra Leone</p>
              <p>📞 (+232) 76 XXX XXX</p>
              <p>📧 info@henmatschool.edu.sl</p>
              <p className="pt-1">
                <Link
                  href="/login"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300 hover:text-amber-200 transition-colors"
                >
                  Student &amp; Parent Portal &rarr;
                </Link>
              </p>
            </address>
          </div>

          {/* Social Media & Motto */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider mb-4 text-amber-400">
              Connect With Us
            </h3>
            <p className="text-blue-200/80 text-sm mb-4 leading-relaxed">
              Follow campus news, student achievements, and upcoming school
              events.
            </p>

            <div className="flex items-center gap-3">
              <motion.a
                whileHover={{ y: -3, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-amber-400 hover:text-slate-950 flex items-center justify-center text-blue-100 transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H7.5v3.2h2.7V22h3.3z" />
                </svg>
              </motion.a>

              <motion.a
                whileHover={{ y: -3, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#"
                aria-label="X / Twitter"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-amber-400 hover:text-slate-950 flex items-center justify-center text-blue-100 transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </motion.a>

              <motion.a
                whileHover={{ y: -3, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-amber-400 hover:text-slate-950 flex items-center justify-center text-blue-100 transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.2c3.2 0 3.6 0 4.9.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.9.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9-.1-1.3-.1-1.6-.1-4.8s0-3.6.1-4.8c.1-3.2 1.7-4.8 4.9-4.9 1.2-.1 1.6-.1 4.8-.1zm0-2.2C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z" />
                </svg>
              </motion.a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-5 text-xs sm:text-sm text-blue-300/75 gap-3">
          <p>
            &copy; {currentYear} Henmat International School. All rights
            reserved.
          </p>
          <ul className="flex items-center gap-6">
            {legalLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className="hover:text-amber-400 transition-colors"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </footer>
  );
}