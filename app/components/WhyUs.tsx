"use client";

const items = [
  {
    title: "طراحی مدرن",
    text: "طراحی رابط‌های کاربری زیبا، حرفه‌ای و متناسب با نیاز هر کسب‌وکار.",
  },
  {
    title: "تکنولوژی روز",
    text: "استفاده از ابزارها و فریم‌ورک‌های جدید برای ساخت پروژه‌های سریع و قدرتمند.",
  },
  {
    title: "تجربه کاربری عالی",
    text: "تمرکز بر ساخت تجربه‌ای ساده، روان و جذاب برای کاربران.",
  },
  {
    title: "پشتیبانی حرفه‌ای",
    text: "همراهی و پشتیبانی پس از انجام پروژه برای اطمینان از عملکرد بهتر.",
  },
];

export default function WhyUs() {
  return (
    <section
      id="whyus"
      className="bg-sky-50 py-24"
    >
      <div className="mx-auto max-w-7xl px-6">

        <div className="mx-auto max-w-3xl text-center">

          <span className="font-semibold text-cyan-600">
            چرا ما؟
          </span>

          <h2 className="mt-4 text-5xl font-bold text-gray-900">
            انتخاب حرفه‌ای برای ساخت آینده دیجیتال
          </h2>

          <p className="mt-6 leading-8 text-gray-600">
            ما با ترکیب طراحی خلاقانه، برنامه‌نویسی قدرتمند
            و شناخت نیازهای کسب‌وکارها، راهکارهای دیجیتال
            حرفه‌ای ارائه می‌دهیم.
          </p>

        </div>


        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {items.map((item, index) => (

            <div
  key={index}
  className="group rounded-3xl border border-gray-100 bg-white p-8 shadow-lg transition duration-300 hover:-translate-y-3 hover:shadow-2xl"
>

              <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-cyan-400 to-cyan-600 text-3xl font-bold text-white shadow-lg transition group-hover:scale-110">
  {index + 1}
</div>

              <h3 className="mt-6 text-2xl font-bold text-gray-900">
                {item.title}
              </h3>

              <p className="mt-4 leading-7 text-gray-600">
                {item.text}
              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}