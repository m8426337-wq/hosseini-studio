"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="bg-sky-50 py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">


        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          <span className="rounded-full bg-cyan-100 px-4 py-2 text-sm font-semibold text-cyan-700">
            Welcome to SMH Studio
          </span>


          <h1 className="mt-6 text-5xl font-bold leading-tight text-gray-900 lg:text-6xl">
            طراحی سایت، طراحی لوگو و توسعه نرم‌افزار
          </h1>


          <p className="mt-8 text-lg leading-8 text-gray-600">
            ما در SMH Studio با استفاده از جدیدترین فناوری‌های روز دنیا،
            وب‌سایت‌های مدرن، لوگوهای اختصاصی، رابط کاربری حرفه‌ای و
            نرم‌افزارهای تحت وب طراحی و توسعه می‌دهیم.
          </p>


          <div className="mt-10 flex flex-wrap gap-4">

            <button className="rounded-full bg-cyan-600 px-8 py-4 font-semibold text-white transition hover:bg-cyan-700">
              ثبت سفارش
            </button>


            <button className="rounded-full border-2 border-cyan-600 px-8 py-4 font-semibold text-cyan-600 transition hover:bg-cyan-600 hover:text-white">
              مشاهده نمونه‌کارها
            </button>

          </div>


          <div className="mt-12 grid grid-cols-3 gap-4">

            <div>
              <h3 className="text-3xl font-bold text-cyan-600">
                +120
              </h3>
              <p className="text-gray-600">
                پروژه
              </p>
            </div>


            <div>
              <h3 className="text-3xl font-bold text-cyan-600">
                +85
              </h3>
              <p className="text-gray-600">
                مشتری
              </p>
            </div>


            <div>
              <h3 className="text-3xl font-bold text-cyan-600">
                24/7
              </h3>
              <p className="text-gray-600">
                پشتیبانی
              </p>
            </div>

          </div>


        </motion.div>



        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="flex h-[500px] items-center justify-center rounded-[40px] bg-gradient-to-br from-cyan-300 to-cyan-600 shadow-2xl"
        >

          <div className="rounded-[60px] bg-white/20 p-5 shadow-xl backdrop-blur">

            <img
              src="/images/logo.png"
              alt="SMH Studio Logo"
              className="h-[430px] w-[430px] rounded-[60px] object-cover"
            />

          </div>

        </motion.div>


      </div>
    </section>
  );
}