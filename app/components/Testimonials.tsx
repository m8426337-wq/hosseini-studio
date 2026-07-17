"use client";

const testimonials = [
  {
    name: "علی مهدوی",
    role: "مدیر کسب‌وکار",
    text: "طراحی سایت بسیار حرفه‌ای بود و باعث شد حضور آنلاین ما بهتر شود.",
  },
  {
    name: "محمد احمدی",
    role: "صاحب برند",
    text: "تیم SMH Studio با دقت و خلاقیت پروژه ما را به بهترین شکل اجرا کرد.",
  },
  {
    name: "سارا کریمی",
    role: "طراح محصول",
    text: "کیفیت طراحی و تجربه کاربری پروژه فوق‌العاده بود.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="bg-sky-50 py-24"
    >
      <div className="mx-auto max-w-7xl px-6">

        <div className="mx-auto max-w-3xl text-center">

          <span className="font-semibold text-cyan-600">
            نظرات مشتریان
          </span>

          <h2 className="mt-4 text-5xl font-bold text-gray-900">
            اعتماد مشتریان، سرمایه ماست
          </h2>

          <p className="mt-6 leading-8 text-gray-600">
            رضایت مشتریان نتیجه کیفیت، تعهد و طراحی حرفه‌ای ماست.
          </p>

        </div>


        <div className="mt-16 grid gap-8 md:grid-cols-3">

          {testimonials.map((item, index) => (

            <div
              key={index}
              className="group rounded-3xl border border-gray-100 bg-white p-8 shadow-lg transition duration-300 hover:-translate-y-3 hover:shadow-2xl"
            >

              <div className="text-6xl font-bold text-cyan-500">
                “
              </div>


              <p className="mt-4 leading-8 text-gray-600">
                {item.text}
              </p>


              <div className="mt-6 text-xl text-cyan-500">
                ★★★★★
              </div>


              <h3 className="mt-6 text-xl font-bold text-gray-900">
                {item.name}
              </h3>


              <p className="mt-2 text-gray-500">
                {item.role}
              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}