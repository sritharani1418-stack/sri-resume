export default function Resume() {
  return (
    <section id="resume" className="section fade-up">
      <h2 className="heading">
        My <span className="gradient-text">Resume</span>
      </h2>

      <div className="card p-8 space-y-10">
        {/* Profile */}
        <div>
          <h3 className="text-3xl font-bold">Sritharani</h3>
          <p className="text-blue-400 text-lg mt-2">
            Frontend Developer
          </p>

          <p className="text-gray-300 mt-4 leading-8">
            Passionate Frontend Developer with experience building
            responsive, modern web applications using Next.js,
            React.js, TypeScript, and Tailwind CSS.
          </p>
        </div>

        {/* Personal Information */}
        <div>
          <h3 className="text-2xl font-semibold mb-4 border-b border-slate-700 pb-2">
            Personal Information
          </h3>

          <div className="grid md:grid-cols-2 gap-4 text-gray-300">
            <p><span className="font-semibold">Sritharani:</span> Your Name</p>
            <p><span className="font-semibold">sritharani1418:</span> yourname@gmail.com</p>
            <p><span className="font-semibold">8248659922:</span> +91 9876543210</p>
            <p><span className="font-semibold">Tamil Nadu, India:</span> Tamil Nadu, India</p>
          </div>
        </div>

        {/* Skills */}
        <div>
          <h3 className="text-2xl font-semibold mb-4 border-b border-slate-700 pb-2">
            Technical Skills
          </h3>

          <div className="flex flex-wrap gap-3">
            {[
              "HTML",
              "CSS",
              "JavaScript",
              "TypeScript",
              "React",
              "Next.js",
              "Tailwind CSS",
              "Git",
              "GitHub",
            ].map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 rounded-full bg-blue-600 text-white"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Experience */}
        <div>
          <h3 className="text-2xl font-semibold mb-4 border-b border-slate-700 pb-2">
            Experience
          </h3>

          <div className="space-y-4">
            <div>
              <h4 className="text-xl font-bold">
                Next.js Intern
              </h4>

              <p className="text-blue-400">
                SBS Technologies | 15 Days Internship
              </p>

              <p className="text-gray-300 mt-2">
                Developed responsive web applications using
                Next.js, React.js, and Tailwind CSS while
                building reusable UI components.
              </p>
            </div>
          </div>
        </div>

        {/* Education */}
        <div>
          <h3 className="text-2xl font-semibold mb-4 border-b border-slate-700 pb-2">
            Education
          </h3>

          <div>
            <h4 className="text-xl font-bold">
              Bachelor of Computer Applications (BCA)
            </h4>

            <p className="text-blue-400">
              Your College Name
            </p>

            <p className="text-gray-300">
              2023 – 2026
            </p>
          </div>
        </div>

        {/* Download Button */}
        <div className="text-center">
          <a
            href="/resume.pdf"
            download
            className="btn inline-block"
          >
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}