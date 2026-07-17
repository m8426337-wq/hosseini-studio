"use client";

import { motion } from "framer-motion";

import {
  FaLaptopCode,
  FaPalette,
  FaCode,
  FaMobileAlt,
  FaChartBar,
  FaTools,
} from "react-icons/fa";

const services = [
  {
    icon: <FaLaptopCode />,
    title: "طراحی سایت",
    description:
      "طراحی سایت شرکتی، فروشگاهی و شخصی با جدیدترین تکنولوژی‌ها.",
  },
  {
    icon: <FaPalette />,
    title: "طراحی لوگو",
    description:
      "طراحی لوگوی اختصاصی و هویت بصری برای برندها.",
  },
  {
    icon: <FaCode />,
    title: "برنامه‌نویسی",
    description:
      "توسعه نرم‌افزارهای تحت وب و سیستم‌های اختصاصی.",
  },
  {
    icon: <FaMobileAlt />,
    title: "طراحی رابط کاربری",
    description:
      "طراحی UI/UX مدرن برای وب‌سایت و اپلیکیشن.",
  },
  {
    icon: <FaChartBar />,
    title: "اینفوگرافیک",
    description:
      "طراحی اینفوگرافیک‌های حرفه‌ای و آموزشی.",
  },
  {
    icon: <FaTools />,
    title: "پشتیبانی",
    description:
      "پشتیبانی و بروزرسانی پروژه‌ها پس از تحویل.",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-sky-50 py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="text-center">
          <span className="font-semibold text-cyan-600">
            خدمات ما
          </span>

          <h2 className="mt-4 text-5xl font-bold text-gray-900">
            خدمات تخصصی SMH Studio
          </h2>

          <p className="mt-6 text-gray-600">
            راهکارهای دیجیتال حرفه‌ای برای رشد کسب‌وکار شما
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {services.map((service) => (
            <motion.div
              key={service.title}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              transition={{ duration: 0.25 }}
              className="rounded-3xl bg-white p-8 shadow-lg"
            >

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-100 text-3xl text-cyan-600">
                {service.icon}
              </div>

              <h3 className="mt-6 text-2xl font-bold text-gray-900">
                {service.title}
              </h3>

              <p className="mt-4 leading-7 text-gray-600">
                {service.description}
              </p>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}