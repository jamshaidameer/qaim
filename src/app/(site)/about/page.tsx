import SectionTitle from "@/components/SectionTitle";

export default function AboutPage() {
  return (
    <div className="px-6 py-16 max-w-4xl mx-auto">
      <SectionTitle title="About Me" />
      <p className="mt-4 text-lg leading-relaxed text-gray-700">
        Hello! My name is <span className="font-semibold">Jamshaid Ameer</span>.
        I am a passionate frontend developer who loves building modern and
        scalable web applications using Next.js, TypeScript, and TailwindCSS.
        I enjoy creating user-friendly experiences with clean UI and smooth
        performance.
      </p>
    </div>
  );
}
