// app/(main)/page.js
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";

const EASE_OUT = [0.22, 1, 0.36, 1];

const containerStagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
};

const fadeUpItem = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE_OUT },
  },
};

const LEADERS = [
  {
    id: "proprietor",
    tabLabel: "The Proprietor",
    badge: "Founder & Proprietor",
    heading: "Message from the Proprietor",
    image: "/images/Proprietor.jpg",
    imageAlt: "Proprietor of Henmat International School",
    floatTitle: "Founding Vision",
    floatSubtitle: "Purpose • Integrity • Excellence",
    signature: "The Proprietor",
    role: "Henmat International School",
    paragraphs: [
      "Welcome to Henmat International School. We are committed to creating an environment where every learner is encouraged to pursue excellence, develop good character, and discover their full potential.",
      "Education is the foundation for opportunity and lasting growth. We believe every child deserves quality teaching, discipline, and mentorship that prepares them for tomorrow.",
      "Together with parents and guardians, we work towards building a brighter future for our children and our community.",
    ],
  },
  {
    id: "proprietress",
    tabLabel: "The Proprietress",
    badge: "Co-Founder & Proprietress",
    heading: "Our Vision for the Future",
    image: "/images/Proprietress.jpg",
    imageAlt: "Proprietress of Henmat International School",
    floatTitle: "Holistic Care",
    floatSubtitle: "Discipline • Creativity • Growth",
    signature: "The Proprietress",
    role: "Henmat International School",
    paragraphs: [
      "At Henmat International School, we recognise that education goes beyond the classroom. We strive to develop confident, disciplined, and innovative students who can contribute positively to society.",
      "We nurture each learner academically, socially, and personally in a supportive environment where respect, curiosity, and teamwork thrive.",
      "We value our strong partnership with families as we guide students toward becoming responsible and capable leaders.",
    ],
  },
  {
    id: "supervisor",
    tabLabel: "The supervisor",
    badge: "Academic Leadership",
    heading: "Message from the supervisor",
    image: "/images/principal.jpg",
    imageAlt: "supervisor of Henmat International School",
    floatTitle: "Academic Rigor",
    floatSubtitle: "NPSE • BECE • WASSCE Readiness",
    signature: "The supervisor",
    role: "Henmat International School",
    paragraphs: [
      "Welcome to Henmat International School, where we foster focused learning, strong conduct, and a supportive classroom culture across every grade.",
      "Through dedicated teaching, regular evaluations, and preparation for NPSE, BECE, and WASSCE (WAEC), we equip students with the knowledge and digital skills they need to succeed.",
      "We warmly invite parents and guardians to work closely with us in supporting every student's progress throughout the academic year.",
    ],
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    title: "Quality Education",
    description: "A strong commitment to effective teaching and learning.",
  },
  {
    title: "Supportive Learning Environment",
    description: "An environment that encourages students to grow and succeed.",
  },
  {
    title: "Holistic Development",
    description: "Promoting academic, social, and personal development.",
  },
  {
    title: "Dedicated School Community",
    description: "Building strong partnerships between teachers, parents, and students.",
  },
];

export default function HomePage() {
  const [activeLeaderId, setActiveLeaderId] = useState("proprietor");
  const activeLeader =
    LEADERS.find((leader) => leader.id === activeLeaderId) || LEADERS[0];

  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroImageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const heroTextY = useTransform(scrollYProgress, [0, 1], ["0%", "26%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  return (
    <div className="homepage-content bg-slate-50 text-slate-800 overflow-x-hidden selection:bg-amber-400 selection:text-slate-950">
      {/* =====================================================
          1. HERO SECTION
      ====================================================== */}
      <section
        ref={heroRef}
        className="relative min-h-[85vh] flex items-end text-white overflow-hidden bg-blue-950"
      >
        <motion.div
          style={{ y: heroImageY }}
          initial={{ scale: 1.08, opacity: 0.55 }}
          animate={{ scale: 1, opacity: 0.78 }}
          transition={{ duration: 1.4, ease: EASE_OUT }}
          className="absolute inset-0 will-change-transform"
        >
          <Image
            src="/images/henmat-school-group.jpeg"
            alt="Students of Henmat International School"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </motion.div>

        <div className="absolute inset-0 bg-gradient-to-t from-blue-950/95 via-blue-950/55 to-blue-900/20" />

        <motion.div
          animate={{
            scale: [1, 1.12, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-amber-400/20 blur-3xl pointer-events-none"
        />

        <motion.div
          style={{ y: heroTextY, opacity: heroOpacity }}
          variants={containerStagger}
          initial="hidden"
          animate="visible"
          className="relative z-10 w-full pb-20 pt-28 px-6 will-change-transform"
        >
          <div className="max-w-5xl mx-auto text-center">
            <motion.p
              variants={fadeUpItem}
              className="text-amber-300 font-semibold uppercase tracking-[0.25em] text-xs sm:text-sm mb-4"
            >
              Welcome to Henmat International School
            </motion.p>

            <motion.h1
              variants={fadeUpItem}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 leading-tight drop-shadow-lg"
            >
              Inspiring Excellence,
              <br />
              <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-200 bg-clip-text text-transparent">
                Building Future Leaders
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUpItem}
              className="text-lg md:text-xl text-blue-50 mb-8 max-w-3xl mx-auto leading-relaxed font-light"
            >
              Providing quality education, nurturing talents, building character,
              and empowering students to achieve their full potential.
            </motion.p>

            <motion.div
              variants={fadeUpItem}
              className="flex flex-wrap justify-center gap-4"
            >
              <motion.div
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  href="/about"
                  className="inline-block bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-3.5 rounded-full shadow-xl transition-colors"
                >
                  Discover Our School
                </Link>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  href="/admissions"
                  className="inline-block bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold px-8 py-3.5 rounded-full shadow-xl transition-colors"
                >
                  Apply for Admission
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* =====================================================
          2. FLOATING STATS RIBBON
      ====================================================== */}
      <section className="relative z-20 max-w-6xl mx-auto px-6 -mt-10">
        <motion.div
          variants={containerStagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl shadow-blue-950/10 border border-slate-200/80 p-6"
        >
          <motion.div
            variants={fadeUpItem}
            whileHover={{ y: -3 }}
            className="p-2 text-center lg:border-r border-slate-200/80"
          >
            <p className="text-2xl sm:text-3xl font-extrabold text-blue-950">
              NPSE • BECE • WASSCE
            </p>
            <p className="text-xs sm:text-sm font-medium text-slate-500 mt-1">
              Exam Preparation Pathways
            </p>
          </motion.div>

          <motion.div
            variants={fadeUpItem}
            whileHover={{ y: -3 }}
            className="p-2 text-center sm:border-r border-slate-200/80"
          >
            <p className="text-3xl sm:text-4xl font-extrabold text-amber-600">
              100%
            </p>
            <p className="text-xs sm:text-sm font-medium text-slate-500 mt-1">
              Commitment to Student Growth
            </p>
          </motion.div>

          <motion.div
            variants={fadeUpItem}
            whileHover={{ y: -3 }}
            className="p-2 text-center lg:border-r border-slate-200/80"
          >
            <p className="text-3xl sm:text-4xl font-extrabold text-blue-950">
              STEM + ICT
            </p>
            <p className="text-xs sm:text-sm font-medium text-slate-500 mt-1">
              Future-Ready Digital Skills
            </p>
          </motion.div>

          <motion.div
            variants={fadeUpItem}
            whileHover={{ y: -3 }}
            className="p-2 text-center"
          >
            <p className="text-3xl sm:text-4xl font-extrabold text-blue-800">
              24/7 Portal
            </p>
            <p className="text-xs sm:text-sm font-medium text-slate-500 mt-1">
              Live Results & Parent Access
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* =====================================================
          3. WELCOME / ABOUT SECTION
      ====================================================== */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease: EASE_OUT }}
            className="relative h-[350px] md:h-[450px] rounded-2xl overflow-hidden shadow-xl group"
          >
            <Image
              src="/images/henmat-students.jpg"
              alt="Henmat International School students and teacher"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </motion.div>

          <motion.div
            variants={containerStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.p
              variants={fadeUpItem}
              className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-3"
            >
              About Our School
            </motion.p>

            <motion.h2
              variants={fadeUpItem}
              className="text-3xl md:text-4xl font-extrabold text-blue-950 mb-6"
            >
              Welcome to Henmat International School
            </motion.h2>

            <motion.p
              variants={fadeUpItem}
              className="text-slate-600 leading-relaxed mb-5"
            >
              At <strong className="text-slate-900">Henmat International School</strong>,
              we believe that every child deserves an opportunity to learn, grow,
              and succeed.
            </motion.p>

            <motion.p
              variants={fadeUpItem}
              className="text-slate-600 leading-relaxed mb-5"
            >
              We are committed to providing a supportive learning environment
              where academic achievement, discipline, creativity, and personal
              development are encouraged.
            </motion.p>

            <motion.p
              variants={fadeUpItem}
              className="text-slate-600 leading-relaxed mb-7"
            >
              Our goal is to prepare students with the knowledge, confidence,
              values, and skills they need to become responsible citizens and
              future leaders.
            </motion.p>

            <motion.div variants={fadeUpItem}>
              <Link
                href="/about"
                className="inline-block bg-blue-950 hover:bg-blue-800 text-white px-7 py-3 rounded-lg font-semibold transition"
              >
                Learn More About Us &rarr;
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          4. MESSAGES FROM LEADERSHIP (SWITCHER + ANIMATIONS)
      ====================================================== */}
      <section className="py-24 bg-blue-50/70">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: EASE_OUT }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <p className="text-blue-600 uppercase tracking-widest text-sm font-bold mb-2">
              Leadership
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 mb-3">
              Messages from Our Leadership
            </h2>
            <p className="text-slate-600 mb-6">
              Strong leadership, dedication, and a shared vision drive our
              commitment to quality education.
            </p>

            <div
              role="tablist"
              aria-label="School Leadership Messages"
              className="inline-flex flex-wrap justify-center gap-1.5 p-1.5 bg-white rounded-2xl sm:rounded-full border border-slate-200/90 shadow-sm"
            >
              {LEADERS.map((leader) => {
                const isActive = leader.id === activeLeaderId;
                return (
                  <button
                    key={leader.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveLeaderId(leader.id)}
                    className={`relative px-5 py-2.5 rounded-xl sm:rounded-full text-xs sm:text-sm font-bold transition-colors focus:outline-none ${
                      isActive
                        ? "text-white"
                        : "text-slate-600 hover:text-blue-950"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeLeaderPill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute inset-0 bg-blue-950 rounded-xl sm:rounded-full shadow-md"
                      />
                    )}
                    <span className="relative z-10">{leader.tabLabel}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeLeader.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.42, ease: EASE_OUT }}
              className="bg-white rounded-3xl shadow-xl border border-slate-200/80 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
            >
              <div className="lg:col-span-5 relative flex justify-center">
                <div className="relative w-full max-w-[380px] h-[380px] rounded-2xl overflow-hidden bg-slate-100 shadow-lg">
                  <Image
                    src={activeLeader.image}
                    alt={activeLeader.imageAlt}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 1024px) 100vw, 380px"
                  />
                </div>

                <motion.div
                  animate={{ y: [0, -7, 0] }}
                  transition={{
                    duration: 4.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="hidden sm:block absolute -bottom-4 right-2 lg:-right-3 bg-blue-950 text-white px-4 py-3 rounded-xl shadow-xl border border-amber-400/40"
                >
                  <p className="text-[11px] uppercase tracking-widest text-amber-300 font-semibold">
                    {activeLeader.floatTitle}
                  </p>
                  <p className="text-xs font-bold mt-0.5">
                    {activeLeader.floatSubtitle}
                  </p>
                </motion.div>
              </div>

              <div className="lg:col-span-7">
                <span className="inline-block text-xs font-bold uppercase tracking-widest text-amber-700 bg-amber-50 border border-amber-200 px-3.5 py-1 rounded-full mb-4">
                  {activeLeader.badge}
                </span>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-blue-950 mb-4">
                  {activeLeader.heading}
                </h3>

                {activeLeader.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-slate-600 leading-relaxed mb-4"
                  >
                    {paragraph}
                  </p>
                ))}

                <div className="flex items-center gap-3 pt-4 mt-5 border-t border-slate-200">
                  <div className="w-1.5 h-9 rounded-full bg-amber-500" />
                  <div>
                    <p className="font-bold text-blue-950">
                      {activeLeader.signature}
                    </p>
                    <p className="text-xs text-slate-500">{activeLeader.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* =====================================================
          5. OUR EDUCATIONAL PILLARS
      ====================================================== */}
      <section className="py-24 bg-white text-center">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: EASE_OUT }}
          >
            <p className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-3">
              What We Stand For
            </p>

            <h2 className="text-3xl md:text-4xl font-extrabold text-blue-950 mb-4">
              Our Educational Pillars
            </h2>

            <p className="text-slate-600 max-w-2xl mx-auto mb-12">
              We focus on the essential foundations that help every student
              develop academically, socially, and personally.
            </p>
          </motion.div>

          <motion.div
            variants={containerStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            <motion.div
              variants={fadeUpItem}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 280, damping: 22 }}
              className="p-8 bg-blue-50 rounded-2xl hover:shadow-xl border-b-4 border-blue-700"
            >
              <div className="text-5xl mb-5">📚</div>
              <h3 className="text-xl font-bold text-blue-950 mb-4">
                Academic Excellence
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Encouraging quality teaching, effective learning, and strong
                academic performance.
              </p>
            </motion.div>

            <motion.div
              variants={fadeUpItem}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 280, damping: 22 }}
              className="p-8 bg-blue-50 rounded-2xl hover:shadow-xl border-b-4 border-amber-500"
            >
              <div className="text-5xl mb-5">🌟</div>
              <h3 className="text-xl font-bold text-blue-950 mb-4">
                Character & Discipline
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Developing responsible, respectful, confident, and disciplined
                young people.
              </p>
            </motion.div>

            <motion.div
              variants={fadeUpItem}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 280, damping: 22 }}
              className="p-8 bg-blue-50 rounded-2xl hover:shadow-xl border-b-4 border-blue-700"
            >
              <div className="text-5xl mb-5">💻</div>
              <h3 className="text-xl font-bold text-blue-950 mb-4">
                Innovation & Technology
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Encouraging creativity, digital literacy, critical thinking, and
                problem-solving skills.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          6. WHY CHOOSE HENMAT
      ====================================================== */}
      <section className="py-24 bg-blue-950 text-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            variants={containerStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
          >
            <motion.p
              variants={fadeUpItem}
              className="text-amber-300 uppercase tracking-widest text-sm font-bold mb-3"
            >
              The Henmat Difference
            </motion.p>

            <motion.h2
              variants={fadeUpItem}
              className="text-3xl md:text-4xl font-extrabold mb-8"
            >
              Why Choose Henmat International School?
            </motion.h2>

            <div className="space-y-6">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <motion.div
                  key={item.title}
                  variants={fadeUpItem}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0 w-8 h-8 bg-amber-400 text-slate-950 rounded-full flex items-center justify-center font-bold">
                    ✓
                  </div>

                  <div>
                    <h3 className="font-bold text-lg mb-1">{item.title}</h3>
                    <p className="text-blue-200 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease: EASE_OUT }}
            className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-2xl"
          >
            <Image
              src="/images/henmat-students.jpeg"
              alt="Students of Henmat International School"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          7. LIFE AT HENMAT INTERNATIONAL SCHOOL
      ====================================================== */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: EASE_OUT }}
            className="text-center mb-12"
          >
            <p className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-3">
              Beyond the Classroom
            </p>

            <h2 className="text-3xl md:text-4xl font-extrabold text-blue-950">
              Life at Henmat International School
            </h2>

            <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
              Learning, friendships, teamwork, and experiences that make school
              life meaningful.
            </p>
          </motion.div>

          <motion.div
            variants={containerStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            <motion.div
              variants={fadeUpItem}
              className="relative h-[300px] md:h-[380px] rounded-2xl overflow-hidden group shadow-lg"
            >
              <Image
                src="/images/henmat-students.jpg"
                alt="Henmat school assembly"
                fill
                className="object-cover group-hover:scale-105 transition duration-500"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 to-transparent" />
              <div className="absolute bottom-0 p-7 text-white">
                <h3 className="text-2xl font-bold mb-2">School Community</h3>
                <p className="text-blue-100">
                  Building friendships, unity, and a sense of belonging.
                </p>
              </div>
            </motion.div>

            <motion.div
              variants={fadeUpItem}
              className="relative h-[300px] md:h-[380px] rounded-2xl overflow-hidden group shadow-lg"
            >
              <Image
                src="/images/henmat-teaching-learning.jpeg"
                alt="Henmat students and teacher"
                fill
                className="object-cover group-hover:scale-105 transition duration-500"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 to-transparent" />
              <div className="absolute bottom-0 p-7 text-white">
                <h3 className="text-2xl font-bold mb-2">Teaching & Learning</h3>
                <p className="text-blue-100">
                  Inspiring learners through guidance and collaboration.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          8. NEWS & ANNOUNCEMENTS
      ====================================================== */}
      <section className="py-20 bg-blue-50/70">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap justify-between items-center gap-4 mb-10">
            <div>
              <p className="text-blue-600 uppercase tracking-widest text-sm font-bold mb-2">
                Stay Connected
              </p>
              <h2 className="text-3xl font-extrabold text-blue-950">
                School News & Announcements
              </h2>
            </div>

            <Link
              href="/"
              className="text-blue-700 font-semibold hover:text-blue-950 transition"
            >
              View All News &rarr;
            </Link>
          </div>

          <motion.div
            variants={containerStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            <motion.div
              variants={fadeUpItem}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.25 }}
              className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow border-l-4 border-blue-600"
            >
              <span className="text-sm font-semibold text-blue-600">
                ADMISSIONS
              </span>
              <h3 className="text-xl font-bold my-3 text-blue-950">
                Admissions Information
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Find out more about admission requirements, application
                procedures, and enrolment at Henmat International School.
              </p>
              <Link
                href="/"
                className="text-blue-700 hover:text-blue-950 font-semibold mt-5 inline-block"
              >
                Learn More &rarr;
              </Link>
            </motion.div>

            <motion.div
              variants={fadeUpItem}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.25 }}
              className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow border-l-4 border-amber-500"
            >
              <span className="text-sm font-semibold text-amber-600">
                SCHOOL CALENDAR
              </span>
              <h3 className="text-xl font-bold my-3 text-blue-950">
                Important School Dates
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Stay informed about academic activities, examinations, school
                events, and important dates.
              </p>
              <Link
                href="/"
                className="text-blue-700 hover:text-blue-950 font-semibold mt-5 inline-block"
              >
                View Calendar &rarr;
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          9. ACADEMIC COMMITMENT BANNER
      ====================================================== */}
      <section className="py-16 bg-blue-800 text-white text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: EASE_OUT }}
          className="max-w-5xl mx-auto px-6"
        >
          <h2 className="text-3xl md:text-4xl font-extrabold mb-6">
            Preparing Students for a Brighter Future
          </h2>

          <p className="text-blue-100 text-lg leading-relaxed">
            At Henmat International School, we believe that education is the
            foundation for opportunity and success. Through dedication,
            effective teaching, and continuous learning, we prepare our students
            to face the challenges of tomorrow.
          </p>
        </motion.div>
      </section>

      {/* =====================================================
          10. STUDENT & PARENT PORTAL CTA
      ====================================================== */}
      <section className="bg-slate-950 py-16 text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: EASE_OUT }}
          className="max-w-5xl mx-auto text-center px-6"
        >
          <div className="text-4xl mb-5">🎓</div>

          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-5">
            Student & Parent Portal
          </h2>

          <p className="text-slate-300 text-lg mb-8 max-w-3xl mx-auto">
            Access academic results, timetables, fee records, school
            announcements, and other important information through our online
            portal.
          </p>

          <motion.div
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="inline-block"
          >
            <Link
              href="/login"
              className="inline-block bg-blue-600 hover:bg-blue-500 text-white text-lg font-bold px-10 py-4 rounded-full shadow-xl transition-colors"
            >
              Login to Portal
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}