const projects = {
  "company-website": {
    title: "وب سایت شرکتی",
    image: "/images/website.png",
    description:
      "طراحی یک وب‌سایت شرکتی مدرن با استفاده از Next.js و Tailwind CSS.",
    technologies: ["Next.js", "React", "Tailwind CSS"],
  },

  "online-shop": {
    title: "فروشگاه اینترنتی",
    image: "/images/shop.png",
    description:
      "طراحی فروشگاه اینترنتی با رابط کاربری مدرن و سرعت بالا.",
    technologies: ["Next.js", "Stripe", "Tailwind CSS"],
  },

  "logo-design": {
    title: "طراحی لوگو",
    image: "/images/logo-design.png",
    description:
      "طراحی هویت بصری و لوگوی اختصاصی برای برندها.",
    technologies: ["Illustrator", "Photoshop"],
  },

  dashboard: {
    title: "پنل مدیریت",
    image: "/images/dashboard.png",
    description:
      "ساخت پنل مدیریت حرفه‌ای برای مدیریت اطلاعات.",
    technologies: ["React", "Next.js"],
  },

  "uiux-design": {
    title: "طراحی UI / UX",
    image: "/images/uiux.png",
    description:
      "طراحی رابط کاربری مدرن با تمرکز بر تجربه کاربری.",
    technologies: ["Figma"],
  },

  infographic: {
    title: "اینفوگرافیک",
    image: "/images/infographic.png",
    description:
      "طراحی اینفوگرافیک‌های آموزشی و تبلیغاتی.",
    technologies: ["Illustrator"],
  },
};

export default async function PortfolioPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const project =
    projects[slug as keyof typeof projects];

  if (!project) {
    return (
      <main className="py-24 text-center">
        <h1 className="text-5xl font-bold">
          پروژه پیدا نشد
        </h1>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-sky-50 py-24">
      <div className="mx-auto max-w-5xl px-6">

        <span className="rounded-full bg-cyan-100 px-4 py-2 font-semibold text-cyan-700">
          نمونه کار
        </span>

        <h1 className="mt-6 text-5xl font-bold">
          {project.title}
        </h1>

        <img
          src={project.image}
          alt={project.title}
          className="mt-10 w-full rounded-3xl shadow-xl"
        />

        <p className="mt-10 text-lg leading-9 text-gray-700">
          {project.description}
        </p>

        <h2 className="mt-12 text-2xl font-bold">
          تکنولوژی‌های استفاده شده
        </h2>

        <div className="mt-6 flex flex-wrap gap-4">

          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-cyan-600 px-5 py-2 text-white"
            >
              {tech}
            </span>
          ))}

        </div>

      </div>
    </main>
  );
}