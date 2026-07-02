"use client";

const skills = [
  { name: "HTML", level: 95 },
  { name: "CSS", level: 90 },
  { name: "JavaScript", level: 85 },
  { name: "TypeScript", level: 80 },
  { name: "React.js", level: 90 },
  { name: "Next.js", level: 88 },
  { name: "Tailwind CSS", level: 95 },
  { name: "Git & GitHub", level: 85 },
];

export default function Skills() {
  return (
    <section className="section fade-up">
      <h2 className="heading">
        My <span className="gradient-text">Skills</span>
      </h2>

      <div className="grid md:grid-cols-2 gap-8">
        {skills.map((skill, index) => (
          <div key={index} className="card">
            <div className="flex justify-between mb-3">
              <h3 className="font-semibold text-lg">{skill.name}</h3>
              <span className="text-blue-400">{skill.level}%</span>
            </div>

            <div className="w-full h-3 rounded-full bg-gray-700 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-1000"
                style={{ width: `${skill.level}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}