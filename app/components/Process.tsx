"use client";

const steps = [
  {
    number: "01",
    title: "مشاوره و بررسی نیازها",
    text: "در ابتدا اهداف، نیازها و مسیر مناسب برای اجرای پروژه را بررسی می‌کنیم.",
  },
  {
    number: "02",
    title: "طراحی و برنامه‌ریزی",
    text: "ساختار پروژه، طراحی اولیه و بهترین راهکارهای فنی مشخص می‌شوند.",
  },
  {
    number: "03",
    title: "توسعه و اجرا",
    text: "پروژه با استفاده از تکنولوژی‌های روز طراحی و پیاده‌سازی می‌شود.",
  },
  {
    number: "04",
    title: "تحویل و پشتیبانی",
    text: "پس از تکمیل، پروژه بررسی شده و پشتیبانی لازم ارائه می‌شود.",
  },
];

export default function Process() {
  return (
    <section
      id="process"
      className="bg-sky-50 py-24"
    >
      <div className="mx-auto max-w-7xl px-6">

        <div className="mx-auto max-w-3xl text-center">

          <span className="font-semibold text-cyan-600">
            روند کار
          </span>

          <h2 className="mt-4 text-5xl font-bold text-gray-900">
            مسیر انجام پروژه چگونه است؟
          </h2>

          <p className="mt-6 leading-8 text-gray-600">
            ما پروژه‌ها را با یک روند مشخص و حرفه‌ای
            از ایده تا اجرا پیش می‌بریم.
          </p>

        </div>


        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {steps.map((step) => (

            <div
              key={step.number}
              className="group rounded-3xl border border-gray-100 bg-white p-8 shadow-lg transition duration-300 hover:-translate-y-3 hover:shadow-2xl"
            >

              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-cyan-700 text-3xl font-bold text-white shadow-lg transition group-hover:scale-110">
                {step.number}
              </div>


              <h3 className="mt-6 text-2xl font-bold text-gray-900">
                {step.title}
              </h3>


              <p className="mt-4 leading-7 text-gray-600">
                {step.text}
              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}