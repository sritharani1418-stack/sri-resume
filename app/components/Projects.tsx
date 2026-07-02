const projects = [
  {
    title: "Professional Resume",
    tech: "Next.js • Tailwind CSS",
    description:
      "A modern responsive resume website with smooth animations, dark mode UI, and reusable components.",
  },
  {
    title: "UPI Payment QR",
    tech: "Next.js • TypeScript",
    description:
      "Dynamic UPI QR Code Generator with premium glassmorphism interface and responsive layout.",
  },
  {
    title: "Real-Time Calendar",
    tech: "React • Tailwind CSS",
    description:
      "Interactive calendar application featuring month navigation and a modern responsive design.",
  },
  {
    title: "Premium Upload UI",
    tech: "Next.js • Tailwind CSS",
    description:
      "Beautiful drag-and-drop file upload interface with animated cards and progress indicators.",
  },
];

export default function Projects() {
  return (
    <section className="section fade-up">
      <h2 className="heading">
        My <span className="gradient-text">Projects</span>
      </h2>

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className="card hover:-translate-y-3 transition-all duration-300"
          >
            <h3 className="text-2xl font-bold mb-4">
              {project.title}
            </h3>

            <span className="inline-block bg-blue-600 px-4 py-2 rounded-full text-sm mb-5">
              {project.tech}
            </span>

            <p className="text-gray-300 leading-7">
              {project.description}
            </p>

            <div className="flex gap-4 mt-8">
              <button className="btn">
                Live Demo
              </button>

              <button className="border border-blue-500 px-6 py-3 rounded-full hover:bg-blue-500 transition">
                GitHub
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}