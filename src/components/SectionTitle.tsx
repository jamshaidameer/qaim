export default function SectionTitle({ title }: { title: string }) {
  return (
    <h2 className="text-3xl font-bold text-center text-gray-800 border-b-4 border-blue-600 inline-block px-4 pb-2">
      {title}
    </h2>
  );
}
