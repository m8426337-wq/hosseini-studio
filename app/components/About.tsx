"use client";

export default function About() {
  return (
    <section
      id="about"
      className="bg-sky-50 py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">

        <div className="flex h-[450px] items-center justify-center rounded-3xl bg-gradient-to-br from-cyan-300 to-cyan-600">
  <img
    src="/images/logo.png"
    alt="SMH Studio Logo"
    className="h-96 w-96 rounded-[50px] object-cover"
  />
</div>

        <div>

          <span className="font-semibold text-cyan-600">
            درباره ما
          </span>

          <h2 className="mt-4 text-5xl font-bold leading-tight text-gray-900">
            طراحی حرفه‌ای برای کسب‌وکارهای مدرن
          </h2>

          <p className="mt-8 leading-8 text-gray-600">
            SMH Studio با تمرکز بر طراحی سایت، برنامه‌نویسی،
            طراحی لوگو، رابط کاربری، طراحی اینفوگرافیک و
            توسعه نرم‌افزارهای تحت وب فعالیت می‌کند.
            هدف ما ارائه راهکارهای مدرن، سریع و حرفه‌ای
            برای رشد کسب‌وکارهای دیجیتال است.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-6">

            <div className="rounded-2xl bg-white p-6 shadow-lg">
              <h3 className="text-3xl font-bold text-cyan-600">
                +120
              </h3>

              <p className="mt-2 text-gray-600">
                پروژه موفق
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-lg">
              <h3 className="text-3xl font-bold text-cyan-600">
                +85
              </h3>

              <p className="mt-2 text-gray-600">
                مشتری راضی
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}