export default function Experience() {
  const experience = [
    {
      role: "Next.js Intern",
      company: "SBS Technologies",
      period: "2026 (15 Days Internship)",
      description:
        "Developed responsive web applications using Next.js and Tailwind CSS. Built reusable UI components and gained experience with the App Router.",
    },
    {
      role: "Frontend Developer",
      company: "Personal Projects",
      period: "2025 - Present",
      description:
        "Created modern portfolio websites, dashboards, payment QR pages, calendars, and responsive user interfaces using React and Tailwind CSS.",
    },
  ];

  return (
    <section className="section fade-up">
      <h2 className="heading">
        Work <span className="gradient-text">Experience</span>
      </h2>

      <div className="space-y-8">
        {experience.map((item, index) => (
          <div
            key={index}
            className="card hover:scale-[1.02] transition-all duration-300"
          >
            <div className="flex flex-col md:flex-row md:justify-between md:items-center">
              <div>
                <h3 className="text-2xl font-bold text-white">
                  {item.role}
                </h3>

                <p className="text-blue-400 font-medium mt-1">
                  {item.company}
                </p>
              </div>

              <span className="text-gray-400 mt-3 md:mt-0">
                {item.period}
              </span>
            </div>

            <p className="text-gray-300 mt-5 leading-8">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}