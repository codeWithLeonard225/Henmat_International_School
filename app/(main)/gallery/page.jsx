// app/gallery/GalleryClient.js
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const EASE_OUT = [0.22, 1, 0.36, 1];

const galleryItems = [
  {
    id: "gal-1",
    type: "image",
    src: "/images/henmat-students.jpg",
    alt: "Henmat International School Morning Assembly",
    category: "Campus Life",
    title: "School Community & Assembly",
    description:
      "Learners gathered in unity, discipline, and pride during our school-wide morning assembly.",
  },
  {
    id: "gal-2",
    type: "image",
    src: "/images/henmat-school-group.jpg",
    alt: "Classroom Teaching and Mentorship",
    category: "Academics & STEM",
    title: "Interactive Classroom Learning",
    description:
      "Dedicated educators guiding students through collaborative, child-centered classroom sessions.",
  },
  {
    id: "gal-3",
    type: "image",
    src: "/images/sports1.jpg",
    alt: "Inter-House Athletics & Football",
    category: "Sports",
    title: "Inter-House Sports Meet",
    description:
      "Students demonstrating agility, teamwork, and sportsmanship during our annual inter-house athletics competition.",
  },
  {
    id: "gal-4",
    type: "image",
    src: "/images/sports2.jpg",
    alt: "School Athletics & Team Games",
    category: "Sports",
    title: "School Sports Championship",
    description:
      "Highlights from our student athletes representing Henmat International School in inter-school tournaments.",
  },
  {
    id: "gal-5",
    type: "video",
    src: "/videos/fieldtrip.mp4",
    alt: "Educational Field Trip",
    category: "Field Trips",
    title: "Educational & Cultural Excursion",
    description:
      "An engaging hands-on field trip connecting classroom lessons with real-world discovery.",
  },
  {
    id: "gal-6",
    type: "image",
    src: "/images/debate1.jpg",
    alt: "Debate and Quiz Competition",
    category: "Debates & Clubs",
    title: "Inter-School Debate & Quiz",
    description:
      "Our speakers articulating ideas with confidence, critical thinking, and eloquence.",
  },
  {
    id: "gal-7",
    type: "video",
    src: "/videos/debate.mp4",
    alt: "Debate & Literary Society Highlights",
    category: "Debates & Clubs",
    title: "Literary & Debate Society Highlights",
    description:
      "Video highlights from student presentations, public speaking, and leadership club activities.",
  },
];

const categories = [
  "All",
  "Campus Life",
  "Academics & STEM",
  "Sports",
  "Field Trips",
  "Debates & Clubs",
];

export default function GalleryClient() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [modalIndex, setModalIndex] = useState(null);

  const filteredItems =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  const modalItem = modalIndex !== null ? filteredItems[modalIndex] : null;

  useEffect(() => {
    setModalIndex(null);
  }, [activeCategory]);

  useEffect(() => {
    if (modalIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setModalIndex(null);
      } else if (e.key === "ArrowRight") {
        setModalIndex((prev) =>
          prev !== null ? (prev + 1) % filteredItems.length : null
        );
      } else if (e.key === "ArrowLeft") {
        setModalIndex((prev) =>
          prev !== null
            ? (prev - 1 + filteredItems.length) % filteredItems.length
            : null
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalIndex, filteredItems.length]);

  const handlePrevModal = (e) => {
    e.stopPropagation();
    setModalIndex((prev) =>
      prev !== null ? (prev - 1 + filteredItems.length) % filteredItems.length : 0
    );
  };

  const handleNextModal = (e) => {
    e.stopPropagation();
    setModalIndex((prev) =>
      prev !== null ? (prev + 1) % filteredItems.length : 0
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 selection:bg-amber-400 selection:text-slate-950">
      {/* =====================================================
          1. HERO HEADER
      ====================================================== */}
      <section className="relative bg-blue-950 text-white pt-28 pb-20 px-6 overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-amber-400/15 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-blue-500/20 blur-3xl pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE_OUT }}
          className="relative z-10 max-w-4xl mx-auto text-center"
        >
          <span className="inline-block text-xs sm:text-sm font-bold uppercase tracking-[0.25em] text-amber-300 mb-3">
            Campus Moments
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-4 leading-tight">
            Henmat School Gallery
          </h1>
          <p className="text-blue-100/90 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed font-light">
            A visual showcase of academic excellence, student life, athletic
            competitions, field trips, and leadership activities.
          </p>
        </motion.div>
      </section>

      {/* =====================================================
          2. FILTER TABS & GALLERY GRID
      ====================================================== */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        {/* Category Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`relative px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm transition-colors ${
                  isActive
                    ? "text-white"
                    : "bg-white text-blue-950 border border-slate-200 hover:border-blue-300 hover:bg-blue-50"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeGalleryCategory"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 bg-blue-950 rounded-full shadow-md"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.article
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.96, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.4, ease: EASE_OUT }}
                whileHover={{ y: -6 }}
                onClick={() => setModalIndex(index)}
                className="bg-white rounded-2xl shadow-sm hover:shadow-2xl border border-slate-200/80 hover:border-blue-300 overflow-hidden transition-shadow cursor-pointer flex flex-col group"
              >
                <div className="relative h-64 md:h-72 w-full bg-blue-950/10 overflow-hidden">
                  {item.type === "image" ? (
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  ) : (
                    <>
                      <video
                        src={item.src}
                        className="w-full h-full object-cover"
                        muted
                        loop
                        playsInline
                      />
                      <div className="absolute inset-0 bg-blue-950/30 flex items-center justify-center">
                        <span className="w-12 h-12 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center text-lg font-bold shadow-lg group-hover:scale-110 transition-transform">
                          ▶
                        </span>
                      </div>
                    </>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-blue-950/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                  <span className="absolute top-3 right-3 bg-blue-950/85 text-amber-300 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full backdrop-blur-sm shadow">
                    {item.category}
                  </span>
                </div>

                {/* Title & Description */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-extrabold text-blue-950 group-hover:text-blue-800 transition-colors mb-2">
                      {item.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <p className="text-xs font-bold text-amber-700 mt-4 pt-3 border-t border-slate-100">
                    {item.type === "video" ? "Watch Video" : "View Photo"} &rarr;
                  </p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* =====================================================
          3. LIGHTBOX MODAL WITH NEXT / PREV CONTROLS
      ====================================================== */}
      <AnimatePresence>
        {modalItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 bg-blue-950/85 backdrop-blur-md flex items-center justify-center z-50 p-4"
            onClick={() => setModalIndex(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.3, ease: EASE_OUT }}
              className="relative bg-white rounded-3xl overflow-hidden max-w-4xl w-full shadow-2xl border border-slate-200"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top Close Button */}
              <button
                type="button"
                onClick={() => setModalIndex(null)}
                aria-label="Close preview"
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-blue-950/85 hover:bg-blue-900 text-white font-bold flex items-center justify-center shadow-lg transition"
              >
                ✕
              </button>

              {/* Prev / Next Navigation Buttons */}
              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevModal}
                    aria-label="Previous item"
                    className="absolute left-3 top-1/3 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/90 hover:bg-amber-400 text-blue-950 font-bold flex items-center justify-center shadow-lg transition"
                  >
                    &#8592;
                  </button>
                  <button
                    type="button"
                    onClick={handleNextModal}
                    aria-label="Next item"
                    className="absolute right-3 top-1/3 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/90 hover:bg-amber-400 text-blue-950 font-bold flex items-center justify-center shadow-lg transition"
                  >
                    &#8594;
                  </button>
                </>
              )}

              {/* Media Stage */}
              <div className="relative w-full h-[320px] sm:h-[460px] bg-slate-950">
                {modalItem.type === "image" ? (
                  <Image
                    src={modalItem.src}
                    alt={modalItem.alt}
                    fill
                    className="object-contain"
                    sizes="(max-width: 1024px) 100vw, 900px"
                  />
                ) : (
                  <video
                    src={modalItem.src}
                    className="w-full h-full object-contain"
                    controls
                    autoPlay
                  />
                )}
              </div>

              {/* Caption Footer */}
              <div className="p-6 sm:p-8 text-center bg-white">
                <span className="inline-block text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full mb-2">
                  {modalItem.category}
                </span>
                <h3 className="text-2xl font-extrabold text-blue-950 mb-2">
                  {modalItem.title}
                </h3>
                <p className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base">
                  {modalItem.description}
                </p>

                <div className="mt-6 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setModalIndex(null)}
                    className="px-8 py-2.5 bg-blue-950 text-amber-300 font-bold rounded-full hover:bg-blue-900 transition shadow-md"
                  >
                    Close Preview
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =====================================================
          4. CAMPUS VISIT CTA
      ====================================================== */}
      <section className="bg-slate-950 py-14 text-white text-center px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-3">
            Experience Henmat International School in Person
          </h2>
          <p className="text-slate-300 mb-6">
            Schedule a campus visit or get in touch with our team to learn more
            about our programs and student life.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold px-8 py-3 rounded-full shadow-lg transition-colors"
          >
            Contact Us &rarr;
          </Link>
        </div>
      </section>
    </div>
  );
}