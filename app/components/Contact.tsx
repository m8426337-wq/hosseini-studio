"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

export default function Contact() {

  const form = useRef<HTMLFormElement>(null);
  const [sent, setSent] = useState(false);

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.current) return;

    emailjs
      .sendForm(
        "service_excmvog",
        "template_vhdnk3o",
        form.current,
        "WARilU-pim8dpk8EX"
      )
      .then(() => {
        setSent(true);
        form.current?.reset();
      })
      .catch((error) => {
        console.log(error);
      });
  };


  return (
    <section
      id="contact"
      className="bg-sky-50 py-24"
    >
      <div className="mx-auto max-w-7xl px-6">

        <div className="grid gap-12 lg:grid-cols-2">

          <div>

            <span className="font-semibold text-cyan-600">
              ارتباط با ما
            </span>

            <h2 className="mt-4 text-5xl font-bold leading-tight text-gray-900">
              آماده شروع یک پروژه حرفه‌ای هستید؟
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              برای طراحی سایت، برنامه‌نویسی، طراحی لوگو،
              رابط کاربری و خدمات دیجیتال با ما در ارتباط باشید.
            </p>

          </div>


          <form
            ref={form}
            onSubmit={sendEmail}
            className="rounded-3xl border border-gray-100 bg-white p-8 shadow-xl"
          >

            <input
              name="name"
              type="text"
              placeholder="نام شما"
              className="mb-5 w-full rounded-2xl border border-gray-200 p-4 outline-none focus:border-cyan-500"
              required
            />


            <input
              name="email"
              type="email"
              placeholder="ایمیل شما"
              className="mb-5 w-full rounded-2xl border border-gray-200 p-4 outline-none focus:border-cyan-500"
              required
            />


            <textarea
              name="message"
              placeholder="پیام شما"
              rows={5}
              className="mb-5 w-full rounded-2xl border border-gray-200 p-4 outline-none focus:border-cyan-500"
              required
            />


            <button
              type="submit"
              className="w-full rounded-2xl bg-gradient-to-r from-cyan-500 to-cyan-700 py-4 font-bold text-white transition hover:scale-105"
            >
              ارسال پیام
            </button>


            {sent && (
              <p className="mt-4 text-center font-semibold text-green-600">
                پیام شما با موفقیت ارسال شد ✅
              </p>
            )}

          </form>

        </div>

      </div>
    </section>
  );
}