"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const projects = [
  {
    image: "/images/website.png",
    title: "وب سایت شرکتی",
    category: "طراحی سایت",
    slug: "company-website",
  },
  {
    image: "/images/shop.png",
    title: "فروشگاه اینترنتی",
    category: "Next.js",
    slug: "online-shop",
  },
  {
    image: "/images/logo-design.png",
    title: "طراحی لوگو",
    category: "Branding",
    slug: "logo-design",
  },
  {
    image: "/images/dashboard.png",
    title: "پنل مدیریت",
    category: "Web App",
    slug: "dashboard",
  },
  {
    image: "/images/uiux.png",
    title: "داشبورد مدیریتی",
    category: "UI / UX",
    slug: "uiux-design",
  },
  {
    image: "/images/infographic.png",
    title: "اینفوگرافیک",
    category: "Graphic Design",
    slug: "infographic",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="text-center">

          <span className="font-semibold text-cyan-600">
            نمونه کارها
          </span>

          <h2 className="mt-4 text-5xl font-bold text-gray-900">
            برخی از پروژه‌های ما
          </h2>

          <p className="mt-6 text-gray-600">
            نمونه‌ای از خدمات و پروژه‌های انجام شده توسط SMH Studio
          </p>

        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {projects.map((project) => (

            <motion.div
              key={project.slug}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden rounded-3xl bg-white shadow-xl"
            >

              <div className="group relative overflow-hidden">

                <img
                  src={project.image}
                  alt={project.title}
                  className="h-64 w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 opacity-0 transition duration-500 group-hover:opacity-100">

                  <h3 className="text-2xl font-bold text-white">
                    {project.title}
                  </h3>

                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="mt-5 rounded-full bg-cyan-500 px-6 py-3 font-semibold text-white transition hover:bg-cyan-600"
                  >
                    مشاهده پروژه
                  </Link>

                </div>

              </div>

              <div className="p-6">

                <span className="text-sm font-semibold text-cyan-600">
                  {project.category}
                </span>

                <h3 className="mt-2 text-2xl font-bold">
                  {project.title}
                </h3>

                <p className="mt-4 text-gray-600">
                  پروژه‌ای مدرن با طراحی اختصاصی و کیفیت بالا.
                </p>

                <Link
                  href={`/portfolio/${project.slug}`}
                  className="mt-6 inline-block rounded-full bg-cyan-600 px-6 py-3 font-semibold text-white transition hover:bg-cyan-700"
                >
                  مشاهده پروژه
                </Link>

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}