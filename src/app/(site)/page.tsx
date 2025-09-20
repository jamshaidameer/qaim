import Hero from "@/components/Hero";
import SectionTitle from "@/components/SectionTitle";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/data";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <Hero />

      {/* Projects Section */}
      <div className="px-6 py-16 max-w-7xl mx-auto">
        <SectionTitle title="Mere Projects" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>

      {/* Skills Section (extra stylish add kiya) */}
      <div className="px-6 py-16 max-w-5xl mx-auto text-center">
        <SectionTitle title="Meri Skills" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10">
          {["Next.js", "Tailwind CSS", "TypeScript", "UI/UX Design"].map(
            (skill, i) => (
              <div
                key={i}
                className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl shadow hover:shadow-md transition"
              >
                <h4 className="text-lg font-semibold text-gray-800">{skill}</h4>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}
