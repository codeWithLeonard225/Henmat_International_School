// app/about/page.js
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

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

const CORE_VALUES = [
  {
    letter: "a",
    title: "Excellence",
    description:
      "Pursuing high academic standards, quality teaching, and continuous growth across every stage of learning.",
  },
  {
    letter: "b",
    title: "Integrity",
    description:
      "Upholding honesty, moral uprightness, and ethical conduct in all actions and decisions.",
  },
  {
    letter: "c",
    title: "Respect",
    description:
      "Fostering mutual respect, empathy, and inclusion among learners, staff, parents, and the community.",
  },
  {
    letter: "d",
    title: "Accountability",
    description:
      "Taking ownership of responsibilities, commitments, and outcomes with transparency and sound governance.",
  },
  {
    letter: "e",
    title: "Professionalism",
    description:
      "Delivering dedicated service, sound work ethics, and continuous improvement across our school team.",
  },
  {
    letter: "f",
    title: "Child-Centered Service",
    description:
      "Placing every learner's intellectual, moral, emotional, physical, and social wellbeing at the heart of what we do.",
  },
  {
    letter: "g",
    title: "Innovation",
    description:
      "Encouraging creativity, critical thinking, and modern approaches that prepare learners for a changing world.",
  },
];

// Update names, positions, departments, and photo paths in /public/images/staff/
const STAFF_MEMBERS = [
  {
    id: "staff-1",
    name: "The Proprietor",
    position: "Founder & Proprietor",
    department: "Administration",
    category: "Administration",
    // qualification: "Executive Leadership & Governance",
    image: "/images/henmat-leader-1.jpg",
  },
  {
    id: "staff-2",
    name: "The Proprietress",
    position: "Co-Founder & Proprietress",
    department: "Administration & Welfare",
    category: "Administration",
    // qualification: "Student Welfare & Development",
    image: "/images/henmat-leader-2.jpg",
  },
  {
    id: "staff-3",
    name: "The Principal",
    position: "School Principal",
    department: "Academic Leadership",
    category: "Administration",
    // qualification: "M.Ed. / B.Ed. Educational Administration",
    image: "/images/principal.jpg",
  },
  {
    id: "staff-4",
    name: "Vice Principal (Academics)",
    position: "Vice Principal & Exam Coordinator",
    department: "Curriculum & Assessments",
    category: "Administration",
    // qualification: "B.Sc. (Hons), Dip. Ed.",
    image: "/images/staff/vice-principal.jpg",
  },
  {
    id: "staff-5",
    name: "Head of Sciences",
    position: "Senior Science & Mathematics Teacher",
    department: "SSS & JSS Sciences",
    category: "Academics",
    // qualification: "B.Sc. Physics & Mathematics",
    image: "/images/staff/head-science.jpg",
  },
  {
    id: "staff-6",
    name: "Head of Humanities & Commercial",
    position: "Senior Commercial & Arts Teacher",
    department: "SSS Commercial & Arts",
    category: "Academics",
    // qualification: "B.A. / B.Com. Education",
    image: "/images/staff/head-commercial.jpg",
  },
  {
    id: "staff-7",
    name: "ICT & Digital Literacy Lead",
    position: "Computer Science Instructor",
    department: "STEM & Digital Innovation",
    category: "Academics",
    // qualification: "B.Sc. Information Technology",
    image: "/images/staff/ict-lead.jpg",
  },
  {
    id: "staff-8",
    name: "Head of Primary Section",
    position: "Primary Coordinator & NPSE Lead",
    department: "Early Years & Primary",
    category: "Academics",
    // qualification: "HTC Primary / B.Ed.",
    image: "/images/staff/head-primary.jpg",
  },
];

const ACADEMIC_LEVELS = [
  {
    stage: "Early Years",
    title: "Daycare & Elementary (Nursery 1 – 3)",
    exam: "Early Childhood Development",
    description:
      "Nurturing early social skills, play-based discovery, phonics, and basic counting in a safe, caring environment.",
  },
  {
    stage: "Foundation Stage",
    title: "Primary School (Classes 1 – 6)",
    exam: "NPSE Preparation",
    description:
      "Building strong literacy, numeracy, curiosity, and confident communication in a warm, child-centered classroom environment.",
  },
  {
    stage: "Middle Stage",
    title: "Junior Secondary (JSS 1 – 3)",
    exam: "BECE Preparation",
    description:
      "Broadening analytical thinking across core sciences, mathematics, languages, social studies, and practical ICT.",
  },
  {
    stage: "Senior Stage",
    title: "Senior Secondary (SSS 1 – 3)",
    exam: "WASSCE (WAEC) Preparation",
    description:
      "Focused specialization in Science, Commercial, and Arts streams with intensive examination readiness and leadership growth.",
  },
];

const WHY_CHOOSE_LIST = [
  "Dedicated professionals committed to effective teaching, discipline, and sound governance",
  "Strong preparation for NPSE, BECE, and WASSCE examinations",
  "Inclusive, child-centered environment supporting intellectual, moral, emotional, physical, and social growth",
  "Integration of creativity, innovation, and modern digital learning",
  "Transparent continuous assessment tracking and digital parent portal",
  "Strong partnership and open communication with parents and the wider community",
];

function StaffCarouselSection({
  staffMembers,
  selectedCategory,
  setSelectedCategory,
}) {
  const [pageIndex, setPageIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);

  useEffect(() => {
    const updateCardsPerView = () => {
      if (window.innerWidth < 640) {
        setCardsPerView(1);
      } else if (window.innerWidth < 1024) {
        setCardsPerView(2);
      } else {
        setCardsPerView(3);
      }
    };

    updateCardsPerView();
    window.addEventListener("resize", updateCardsPerView, { passive: true });
    return () => window.removeEventListener("resize", updateCardsPerView);
  }, []);

  useEffect(() => {
    setPageIndex(0);
  }, [selectedCategory, cardsPerView]);

  const totalPages = Math.max(1, Math.ceil(staffMembers.length / cardsPerView));
  const safePageIndex = Math.min(pageIndex, totalPages - 1);

  const visibleStaff = staffMembers.slice(
    safePageIndex * cardsPerView,
    safePageIndex * cardsPerView + cardsPerView
  );

  const handlePrev = () => {
    setPageIndex((prev) => (prev > 0 ? prev - 1 : totalPages - 1));
  };

  const handleNext = () => {
    setPageIndex((prev) => (prev < totalPages - 1 ? prev + 1 : 0));
  };

  const handleDragEnd = (_event, info) => {
    if (info.offset.x < -60 || info.velocity.x < -400) {
      handleNext();
    } else if (info.offset.x > 60 || info.velocity.x > 400) {
      handlePrev();
    }
  };

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-600">
              Dedicated Team
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 mt-1">
              Our Leadership &amp; Staff
            </h2>
            <p className="text-slate-600 mt-2 max-w-2xl">
              Swipe left or right—or use the controls—to explore our
              administrators, department heads, and teachers.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between sm:justify-end gap-3">
            <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-full border border-slate-200 max-w-full">
              {["All", "Administration", "Academics"].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${
                    selectedCategory === cat
                      ? "bg-blue-950 text-white shadow-sm"
                      : "text-slate-600 hover:text-blue-950"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                type="button"
                onClick={handlePrev}
                aria-label="Previous staff slide"
                className="w-10 h-10 rounded-full bg-blue-950 hover:bg-blue-800 text-white flex items-center justify-center shadow-md transition-colors"
              >
                &#8592;
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                type="button"
                onClick={handleNext}
                aria-label="Next staff slide"
                className="w-10 h-10 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold flex items-center justify-center shadow-md transition-colors"
              >
                &#8594;
              </motion.button>
            </div>
          </div>
        </div>

        <div className="relative touch-pan-y cursor-grab active:cursor-grabbing">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${selectedCategory}-${cardsPerView}-${safePageIndex}`}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.22}
              onDragEnd={handleDragEnd}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.35, ease: EASE_OUT }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {visibleStaff.map((staff) => (
                <article
                  key={staff.id}
                  className="w-full bg-slate-50 hover:bg-white rounded-2xl overflow-hidden border border-slate-200/90 hover:border-blue-300 shadow-sm hover:shadow-xl transition-all group select-none"
                >
                  <div className="relative h-64 sm:h-72 w-full bg-blue-950/10 overflow-hidden">
                    <Image
                      src={staff.image}
                      alt={`${staff.name} - ${staff.position}`}
                      fill
                      draggable={false}
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-blue-950/75 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-3 inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-400 text-slate-950 shadow">
                      {staff.department}
                    </span>
                  </div>

                  <div className="p-5">
                    <h3 className="text-lg font-extrabold text-blue-950 group-hover:text-blue-800 transition-colors">
                      {staff.name}
                    </h3>
                    <p className="text-sm font-semibold text-amber-700 mt-0.5">
                      {staff.position}
                    </p>
                    <p className="text-xs text-slate-500 mt-3 pt-3 border-t border-slate-200/80">
                      {staff.qualification}
                    </p>
                  </div>
                </article>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-7">
            {Array.from({ length: totalPages }).map((_, index) => {
              const active = index === safePageIndex;
              return (
                <button
                  key={index}
                  type="button"
                  onClick={() => setPageIndex(index)}
                  aria-label={`Go to staff page ${index + 1}`}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    active
                      ? "w-8 bg-blue-950"
                      : "w-2.5 bg-slate-300 hover:bg-slate-400"
                  }`}
                />
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export default function AboutPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredStaff =
    selectedCategory === "All"
      ? STAFF_MEMBERS
      : STAFF_MEMBERS.filter((member) => member.category === selectedCategory);

  return (
    <div className="bg-slate-50 text-slate-800 overflow-x-hidden selection:bg-amber-400 selection:text-slate-950">
      {/* =====================================================
          1. HERO SECTION
      ====================================================== */}
      <section className="relative min-h-[60vh] flex items-center bg-blue-950 text-white overflow-hidden pt-20">
        <motion.div
          initial={{ scale: 1.07, opacity: 0.5 }}
          animate={{ scale: 1, opacity: 0.7 }}
          transition={{ duration: 1.3, ease: EASE_OUT }}
          className="absolute inset-0"
        >
          <Image
            src="/images/henmat-students.jpg"
            alt="Henmat International School Campus"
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
            About Henmat International School
          </motion.span>

          <motion.h1
            variants={fadeUpItem}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-5 leading-tight"
          >
            Henmat International School
          </motion.h1>

          <motion.p
            variants={fadeUpItem}
            className="text-lg md:text-xl text-blue-100/90 font-light max-w-3xl mx-auto leading-relaxed"
          >
            A leading centre of educational excellence producing disciplined,
            innovative, responsible, and globally competitive learners.
          </motion.p>
        </motion.div>
      </section>

      {/* =====================================================
          2. WHO WE ARE
      ====================================================== */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            variants={containerStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.span
              variants={fadeUpItem}
              className="text-xs font-bold uppercase tracking-widest text-amber-600"
            >
              Our Identity
            </motion.span>

            <motion.h2
              variants={fadeUpItem}
              className="text-3xl sm:text-4xl font-extrabold text-blue-950 mt-2 mb-5"
            >
              Who We Are
            </motion.h2>

            <motion.p
              variants={fadeUpItem}
              className="text-slate-600 leading-relaxed mb-4"
            >
              <strong className="text-slate-900">
                Henmat International School
              </strong>{" "}
              is committed to nurturing the intellectual, moral, emotional,
              physical, and social development of every learner through dedicated
              professionals, sound governance, effective teaching, and
              innovation.
            </motion.p>

            <motion.p
              variants={fadeUpItem}
              className="text-slate-600 leading-relaxed mb-6"
            >
              Working closely with parents and the wider community, we equip
              students with the knowledge, skills, and values needed to excel in{" "}
              <strong className="text-slate-900">
                NPSE, BECE, and WASSCE
              </strong>{" "}
              and contribute positively to society.
            </motion.p>

            <motion.div
              variants={fadeUpItem}
              className="grid grid-cols-3 gap-4 pt-5 border-t border-slate-200"
            >
              <div>
                <p className="text-2xl font-extrabold text-blue-950">7</p>
                <p className="text-xs text-slate-500 font-medium">
                  Core Values
                </p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-amber-600">5D</p>
                <p className="text-xs text-slate-500 font-medium">
                  Holistic Learner Growth
                </p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-blue-950">100%</p>
                <p className="text-xs text-slate-500 font-medium">
                  Child-Centered Focus
                </p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease: EASE_OUT }}
            className="relative h-[360px] md:h-[430px] rounded-2xl overflow-hidden shadow-2xl border border-slate-200 group"
          >
            <Image
              src="/images/henmat-school-group.jpg"
              alt="Henmat International School Students and Staff"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          3. OUR VISION & OUR MISSION
      ====================================================== */}
      <section className="py-20 bg-blue-50/70">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: EASE_OUT }}
            whileHover={{ y: -5 }}
            className="bg-white p-8 sm:p-10 rounded-2xl shadow-lg border-t-4 border-blue-950"
          >
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-blue-700 bg-blue-50 px-3 py-1 rounded-full mb-4">
              Our Vision
            </span>
            <h3 className="text-2xl font-extrabold text-blue-950 mb-4">
              Leading Centre of Educational Excellence
            </h3>
            <p className="text-slate-600 leading-relaxed mb-4">
              To be a leading centre of educational excellence, producing
              disciplined, innovative, responsible, and globally competitive
              learners equipped with the knowledge, skills, and values necessary
              to contribute positively to society.
            </p>
            <p className="text-slate-600 leading-relaxed">
              The school shall continually strive to provide an educational
              environment that promotes academic excellence, personal integrity,
              leadership, creativity, and lifelong learning.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, delay: 0.12, ease: EASE_OUT }}
            whileHover={{ y: -5 }}
            className="bg-white p-8 sm:p-10 rounded-2xl shadow-lg border-t-4 border-amber-500"
          >
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-amber-700 bg-amber-50 px-3 py-1 rounded-full mb-4">
              Our Mission
            </span>
            <h3 className="text-2xl font-extrabold text-blue-950 mb-4">
              High-Quality, Inclusive &amp; Child-Centred Education
            </h3>
            <p className="text-slate-600 leading-relaxed mb-4">
              To provide high-quality, inclusive, and child-centred education
              through dedicated professionals, sound governance, effective
              teaching, innovation, discipline, and partnership with parents and
              the wider community.
            </p>
            <p className="text-slate-600 leading-relaxed">
              The school is committed to nurturing the intellectual, moral,
              emotional, physical, and social development of every learner.
            </p>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          4. OUR CORE VALUES (a - g)
      ====================================================== */}
      <section className="py-24 bg-slate-50 border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: EASE_OUT }}
            className="text-center max-w-2xl mx-auto mb-14"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-amber-600">
              Our Foundation
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 mt-2 mb-3">
              Our Core Values
            </h2>
            <p className="text-slate-600">
              Seven guiding principles that shape our culture, teaching, and
              service to every learner.
            </p>
          </motion.div>

          <motion.div
            variants={containerStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {CORE_VALUES.map((item) => (
              <motion.div
                key={item.letter}
                variants={fadeUpItem}
                whileHover={{ y: -6 }}
                className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl border border-slate-200/80 hover:border-blue-300 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="w-9 h-9 rounded-xl bg-blue-950 text-amber-400 font-extrabold text-sm uppercase flex items-center justify-center shadow">
                      {item.letter}.
                    </span>
                  </div>
                  <h3 className="text-xl font-extrabold text-blue-950 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          5. ACADEMIC PATHWAY (PRIMARY, JSS & SSS)
      ====================================================== */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: EASE_OUT }}
            className="text-center max-w-2xl mx-auto mb-14"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-blue-700">
              Learning Journey
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 mt-2 mb-3">
              Our Academic Structure
            </h2>
            <p className="text-slate-600">
              A continuous, child-centred learning pathway from foundational
              primary years through senior secondary graduation.
            </p>
          </motion.div>

          <motion.div
            variants={containerStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {ACADEMIC_LEVELS.map((level) => (
              <motion.div
                key={level.title}
                variants={fadeUpItem}
                whileHover={{ y: -6 }}
                className="bg-slate-50 rounded-2xl p-8 border border-slate-200/90 hover:border-blue-300 hover:bg-white shadow-sm hover:shadow-xl transition-all"
              >
                <span className="text-xs font-bold uppercase tracking-wider text-amber-600">
                  {level.stage}
                </span>
                <h3 className="text-xl font-extrabold text-blue-950 mt-1 mb-2">
                  {level.title}
                </h3>
                <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full bg-blue-950 text-amber-300 mb-4">
                  {level.exam}
                </span>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {level.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          6. MEET OUR STAFF & LEADERSHIP (SWIPEABLE CAROUSEL)
      ====================================================== */}
      <StaffCarouselSection
        staffMembers={filteredStaff}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      {/* =====================================================
          7. WHY PARENTS CHOOSE HENMAT
      ====================================================== */}
      <section className="py-20 bg-blue-50/70">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: EASE_OUT }}
          >
            <span className="text-xs font-bold uppercase tracking-widest text-blue-700">
              The Henmat Promise
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 mt-1 mb-8">
              Why Parents Choose Henmat International School
            </h2>
          </motion.div>

          <motion.ul
            variants={containerStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 text-slate-700 text-base"
          >
            {WHY_CHOOSE_LIST.map((point) => (
              <motion.li
                key={point}
                variants={fadeUpItem}
                className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm"
              >
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-950 text-amber-400 text-xs font-bold flex items-center justify-center mt-0.5">
                  ✓
                </span>
                <span>{point}</span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>

      {/* =====================================================
          8. ADMISSIONS & CONTACT CTA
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
            Join Henmat International School
          </h2>
          <p className="text-slate-300 text-lg mb-8">
            Enroll your child in a school committed to academic excellence,
            integrity, discipline, and holistic growth.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/admissions"
                className="inline-block bg-amber-400 hover:bg-amber-300 text-slate-950 px-8 py-3.5 text-base font-bold rounded-full shadow-lg transition-colors"
              >
                Apply for Admission
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/contact"
                className="inline-block bg-white/10 hover:bg-white/20 text-white border border-white/25 px-8 py-3.5 text-base font-semibold rounded-full transition-colors"
              >
                Contact Us Today
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}