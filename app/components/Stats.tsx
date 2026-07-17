"use client";

const stats = [
  {
    number: "+120",
    title: "پروژه موفق",
  },
  {
    number: "+85",
    title: "مشتری راضی",
  },
  {
    number: "+5",
    title: "سال تجربه",
  },
  {
    number: "24/7",
    title: "پشتیبانی",
  },
];

export default function Stats() {
  return (
    <section className="bg-cyan-600 py-24 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((item) => (
            <div
              key={item.title}
              className="text-center"
            >
              <h2 className="text-5xl font-bold">
                {item.number}
              </h2>

              <p className="mt-4 text-lg">
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}