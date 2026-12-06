// app/services/page.js
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const EASE_OUT = [0.22, 1, 0.36, 1];

const containerStagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

const fadeUpItem = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: EASE_OUT },
  },
};

const SERVICES = [
  {
    id: "primary-secondary",
    category: "Academics & Exams",
    badge: "Core Education",
    title: "Primary, JSS & SSS Programs",
    description:
      "Structured, child-centered instruction across Primary, Junior Secondary, and Senior Secondary (Science, Commercial, and Arts streams) aligned with national curriculum standards.",
    highlights: [
      "Small, supportive classroom engagement",
      "Experienced, qualified subject specialists",
      "Continuous assessment and termly progress tracking",
    ],
  },
  {
    id: "exam-prep",
    category: "Academics & Exams",
    badge: "Exam Readiness",
    title: "NPSE, BECE & WASSCE Intensive Prep",
    description:
      "Targeted revision classes, mock examinations, past-question workshops, and individualized academic coaching to build confidence for national exams.",
    highlights: [
      "Timed mock tests and performance reviews",
      "Extra revision clinics for examination classes",
      "Subject-by-subject diagnostic feedback",
    ],
  },
  {
    id: "ict-stem",
    category: "Digital & Co-Curricular",
    badge: "Future Skills",
    title: "ICT, Computer Literacy & STEM Labs",
    description:
      "Hands-on digital education equipping learners with practical computer skills, logical problem-solving, and modern technology fluency.",
    highlights: [
      "Practical computer lab sessions",
      "Foundational digital productivity and coding exposure",
      "Science practicals and inquiry-based learning",
    ],
  },
  {
    id: "digital-portal",
    category: "Digital & Co-Curricular",
    badge: "24/7 Access",
    title: "Student & Parent Digital Portal",
    description:
      "Real-time online access to continuous assessment scores, terminal broadsheets, fee records, and official school announcements from any device.",
    highlights: [
      "Instant test and term result slips",
      "Transparent fee tracking and receipts",
      "Direct school updates for parents and guardians",
    ],
  },
  {
    id: "guidance-mentorship",
    category: "Student Support",
    badge: "Whole-Child Care",
    title: "Guidance, Counseling & Career Mentorship",
    description:
      "Dedicated pastoral care, moral guidance, and academic counseling supporting every learner's emotional, social, and career development.",
    highlights: [
      "Subject stream selection guidance for SSS",
      "Character formation and leadership mentorship",
      "Parent-teacher consultation sessions",
    ],
  },
  {
    id: "clubs-sports",
    category: "Student Support",
    badge: "Beyond Class",
    title: "Sports, Clubs & Co-Curricular Activities",
    description:
      "Balanced physical education, debate, literary societies, and cultural activities designed to build teamwork, confidence, and creativity.",
    highlights: [
      "Inter-house sports and athletics",
      "Debate, quiz, and reading clubs",
      "Leadership and civic service initiatives",
    ],
  },
];

const CATEGORIES = [
  "All Services",
  "Academics & Exams",
  "Digital & Co-Curricular",
  "Student Support",
];

const ENROLLMENT_STEPS = [
  {
    step: "01",
    title: "Inquiry & Campus Visit",
    detail:
      "Visit our campus or reach out to our admissions desk to discuss your child's grade level and learning needs.",
  },
  {
    step: "02",
    title: "Assessment & Placement",
    detail:
      "Applicants complete a friendly placement review so we can place every student at the right academic level.",
  },
  {
    step: "03",
    title: "Registration & Onboarding",
    detail:
      "Complete registration, receive your student ID and portal credentials, and join the Henmat learning community.",
  },
];

export default function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState("All Services");

  const filteredServices =
    selectedCategory === "All Services"
      ? SERVICES
      : SERVICES.filter((service) => service.category === selectedCategory);

  return (
    <div className="bg-slate-50 text-slate-800 overflow-x-hidden selection:bg-amber-400 selection:text-slate-950">
      {/* =====================================================
          1. HERO SECTION
      ====================================================== */}
      <section className="relative min-h-[58vh] flex items-center bg-blue-950 text-white overflow-hidden pt-20">
        <motion.div
          initial={{ scale: 1.07, opacity: 0.5 }}
          animate={{ scale: 1, opacity: 0.7 }}
          transition={{ duration: 1.3, ease: EASE_OUT }}
          className="absolute inset-0"
        >
          <Image
            src="/images/henmat-school-group.jpg"
            alt="Henmat International School Educational Services"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
        </motion.div>

        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/95 via-blue-950/80 to-blue-900/50" />

        <motion.div
          variants={containerStagger}
          initial="hidden"
          animate="visible"
          className="relative z-10 max-w-5xl mx-auto text-center px-6 py-16"
        >
          <motion.span
            variants={fadeUpItem}
            className="inline-block text-xs sm:text-sm font-bold uppercase tracking-[0.25em] text-amber-300 mb-3"
          >
            Programs &amp; Student Support
          </motion.span>

          <motion.h1
            variants={fadeUpItem}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-5 leading-tight"
          >
            Our Educational Services
          </motion.h1>

          <motion.p
            variants={fadeUpItem}
            className="text-lg md:text-xl text-blue-100/90 font-light max-w-3xl mx-auto leading-relaxed"
          >
            Comprehensive academic programs, examination preparation, digital
            learning tools, and whole-child support tailored for every learner.
          </motion.p>
        </motion.div>
      </section>

      {/* =====================================================
          2. FILTERABLE SERVICES GRID
      ====================================================== */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          {/* Section Heading & Category Filter Tabs */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-600">
                What We Offer
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 mt-1">
                Holistic Learning &amp; Campus Services
              </h2>
              <p className="text-slate-600 mt-2 max-w-2xl">
                Explore how Henmat International School supports intellectual,
                moral, social, and digital growth across all grade levels.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                      isActive
                        ? "bg-blue-950 text-white shadow-md"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-blue-950"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Animated Service Cards */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              variants={containerStagger}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredServices.map((service) => (
                <motion.article
                  key={service.id}
                  variants={fadeUpItem}
                  whileHover={{ y: -7 }}
                  transition={{ type: "spring", stiffness: 280, damping: 22 }}
                  className="group bg-slate-50 hover:bg-white rounded-2xl p-8 border border-slate-200/90 hover:border-blue-300 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-amber-100 text-amber-800">
                        {service.badge}
                      </span>
                      <span className="text-xs font-semibold text-slate-400">
                        {service.category}
                      </span>
                    </div>

                    <h3 className="text-xl font-extrabold text-blue-950 group-hover:text-blue-800 transition-colors mb-3">
                      {service.title}
                    </h3>

                    <p className="text-slate-600 text-sm leading-relaxed mb-6">
                      {service.description}
                    </p>
                  </div>

                  <ul className="space-y-2.5 pt-4 border-t border-slate-200/80 text-xs sm:text-sm text-slate-700">
                    {service.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="flex-shrink-0 w-5 h-5 rounded-full bg-blue-950 text-amber-400 text-[10px] font-bold flex items-center justify-center mt-0.5">
                          ✓
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* =====================================================
          3. ENROLLMENT & ONBOARDING PROCESS
      ====================================================== */}
      <section className="py-24 bg-blue-50/70 border-y border-slate-200/70">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: EASE_OUT }}
            className="text-center max-w-2xl mx-auto mb-14"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-blue-700">
              Joining Henmat
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 mt-2 mb-3">
              Simple Enrollment Process
            </h2>
            <p className="text-slate-600">
              Our team guides parents and students smoothly from first inquiry to
              the first day of class.
            </p>
          </motion.div>

          <motion.div
            variants={containerStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {ENROLLMENT_STEPS.map((item) => (
              <motion.div
                key={item.step}
                variants={fadeUpItem}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl p-8 shadow-md border border-slate-200/80"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-950 text-amber-400 font-extrabold text-lg flex items-center justify-center mb-5 shadow">
                  {item.step}
                </div>
                <h3 className="text-xl font-extrabold text-blue-950 mb-2">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          4. CTA BANNER
      ====================================================== */}
      <section className="bg-slate-950 py-16 text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: EASE_OUT }}
          className="max-w-4xl mx-auto text-center px-6"
        >
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
            Have Questions About Our Programs?
          </h2>
          <p className="text-slate-300 text-lg mb-8">
            Speak with our school administration for enrollment details, fee
            schedules, or a campus tour.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/contact"
                className="inline-block bg-amber-400 hover:bg-amber-300 text-slate-950 px-8 py-3.5 text-base font-bold rounded-full shadow-lg transition-colors"
              >
                Contact Our Office &rarr;
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/login"
                className="inline-block bg-white/10 hover:bg-white/20 text-white border border-white/25 px-8 py-3.5 text-base font-semibold rounded-full transition-colors"
              >
                Student &amp; Parent Portal
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}