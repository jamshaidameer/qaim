import SectionTitle from "@/components/SectionTitle";

export default function ServicesPage() {
  const services = [
    { title: "Web Development", desc: "Modern and responsive websites with Next.js & Tailwind." },
    { title: "UI/UX Design", desc: "Clean, user-friendly, and attractive designs." },
    { title: "SEO Optimization", desc: "Rank higher on search engines with optimized websites." },
  ];

  return (
    <div className="px-6 py-16 max-w-5xl mx-auto">
      <SectionTitle title="My Services" />
      <div className="grid md:grid-cols-3 gap-6 mt-8">
        {services.map((s, i) => (
          <div
            key={i}
            className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold text-blue-600">{s.title}</h3>
            <p className="mt-2 text-gray-600">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
