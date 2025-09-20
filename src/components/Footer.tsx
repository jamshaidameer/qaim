export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-6 mt-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
        <p className="text-sm">
          © {new Date().getFullYear()} Jamshaid Ameer. All rights reserved.
        </p>
        <div className="flex gap-4 mt-3 md:mt-0">
          <a href="https://github.com" target="_blank" className="hover:text-white">
            GitHub
          </a>
          <a href="https://linkedin.com" target="_blank" className="hover:text-white">
            LinkedIn
          </a>
          <a href="mailto:someone@example.com" className="hover:text-white">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
