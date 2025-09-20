import SectionTitle from "@/components/SectionTitle";

export default function ContactPage() {
  return (
    <div className="px-6 py-16 max-w-3xl mx-auto">
      <SectionTitle title="Contact Me" />
      <form className="mt-6 bg-white shadow p-6 rounded-xl space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border p-3 rounded-lg"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full border p-3 rounded-lg"
        />
        <textarea
          placeholder="Your Message"
          className="w-full border p-3 rounded-lg h-32"
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}
