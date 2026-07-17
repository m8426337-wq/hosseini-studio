"use client";

export default function Footer() {
  return (
    <footer className="bg-cyan-950 py-10 text-white">

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row">

        <div>
          <h2 className="text-2xl font-bold">
            SMH Studio
          </h2>

          <p className="mt-2 text-cyan-100">
            طراحی و توسعه راهکارهای دیجیتال حرفه‌ای
          </p>
        </div>


        <div className="flex flex-wrap justify-center gap-6 text-cyan-100">

          <a
            href="https://instagram.com/Mohamad_08376"
            target="_blank"
            className="transition hover:text-white"
          >
            اینستاگرام
          </a>


          <a
            href="https://t.me/Mohamad_08376"
            target="_blank"
            className="transition hover:text-white"
          >
            تلگرام
          </a>


          <a
            href="https://eitaa.com/Mohamad_08376"
            target="_blank"
            className="transition hover:text-white"
          >
            ایتا
          </a>


          <a
            href="https://rubika.ir/Mohamad_08376"
            target="_blank"
            className="transition hover:text-white"
          >
            روبیکا
          </a>


          <a
            href="https://ble.ir/Mohamad_08376"
            target="_blank"
            className="transition hover:text-white"
          >
            بله
          </a>

        </div>

      </div>


      <div className="mx-auto mt-8 max-w-7xl border-t border-cyan-800 px-6 pt-6 text-center text-cyan-200">

        © {new Date().getFullYear()} SMH Studio. تمامی حقوق محفوظ است.

      </div>

    </footer>
  );
}