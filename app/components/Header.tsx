"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-cyan-700 bg-cyan-700/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        <a
          href="/"
          className="flex items-center gap-3"
        >
          <img
            src="/images/logo.png"
            alt="SMH Studio Logo"
            className="h-14 w-14 rounded-3xl object-cover"
          />

          <span className="text-3xl font-bold tracking-wide text-white">
            SMH Studio
          </span>
        </a>


        <nav className="hidden items-center gap-8 md:flex">

          <a
            href="/"
            className="font-medium text-white transition hover:text-cyan-100"
          >
            خانه
          </a>

          <a
            href="#services"
            className="font-medium text-white transition hover:text-cyan-100"
          >
            خدمات
          </a>

          <a
            href="#portfolio"
            className="font-medium text-white transition hover:text-cyan-100"
          >
            نمونه کارها
          </a>

          <a
            href="#about"
            className="font-medium text-white transition hover:text-cyan-100"
          >
            درباره ما
          </a>

          <a
            href="#contact"
            className="font-medium text-white transition hover:text-cyan-100"
          >
            تماس با ما
          </a>

        </nav>

<button
  onClick={() => setMenuOpen(!menuOpen)}
  className="text-3xl font-bold text-white transition duration-300 md:hidden"
>
  {menuOpen ? "✕" : "☰"}
</button>

<a
  href="#contact"
  className="hidden rounded-full bg-white px-6 py-3 font-semibold text-cyan-700 transition hover:bg-gray-100 md:block"
>
  ثبت سفارش
</a>

      </div>
      <AnimatePresence>
  {menuOpen && (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.25 }}
      className="border-t border-cyan-600 bg-cyan-700 md:hidden"
    >
    <nav className="flex flex-col px-6 py-4">

      <a
        href="/"
        onClick={() => setMenuOpen(false)}
        className="py-3 text-white"
      >
        خانه
      </a>

      <a
        href="#services"
        onClick={() => setMenuOpen(false)}
        className="py-3 text-white"
      >
        خدمات
      </a>

      <a
        href="#portfolio"
        onClick={() => setMenuOpen(false)}
        className="py-3 text-white"
      >
        نمونه کارها
      </a>

      <a
        href="#about"
        onClick={() => setMenuOpen(false)}
        className="py-3 text-white"
      >
        درباره ما
      </a>

      <a
        href="#contact"
        onClick={() => setMenuOpen(false)}
        className="py-3 text-white"
      >
        تماس با ما
      </a>

      <a
        href="#contact"
        onClick={() => setMenuOpen(false)}
        className="mt-4 rounded-xl bg-white py-3 text-center font-bold text-cyan-700"
      >
        ثبت سفارش
      </a>

    </nav>
  </motion.div>
  )}
</AnimatePresence>
    </header>
  );
}