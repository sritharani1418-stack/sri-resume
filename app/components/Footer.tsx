 import { Github, Linkedin, Mail, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-700">
      <div className="section flex flex-col md:flex-row justify-between items-center gap-6">

        <div>
          <h2 className="text-3xl font-bold gradient-text">
            My Resume
          </h2>

          <p className="text-gray-400 mt-2">
            Thank you for visiting my portfolio.
          </p>
        </div>

        <div className="flex gap-5">
          <a
            href="#"
            className="p-3 rounded-full bg-slate-800 hover:bg-blue-600 transition"
          >
            <Github size={22} />
          </a>

          <a
            href="#"
            className="p-3 rounded-full bg-slate-800 hover:bg-blue-600 transition"
          >
            <Linkedin size={22} />
          </a>

          <a
            href="#"
            className="p-3 rounded-full bg-slate-800 hover:bg-blue-600 transition"
          >
            <Mail size={22} />
          </a>
        </div>
      </div>

      <div className="text-center py-6 border-t border-slate-700 text-gray-400">
        <p className="flex items-center justify-center gap-2">
          © {new Date().getFullYear()} Made with
          <Heart className="text-red-500 fill-red-500" size={18} />
          using Next.js & Tailwind CSS
        </p>
      </div>
    </footer>
  );
}