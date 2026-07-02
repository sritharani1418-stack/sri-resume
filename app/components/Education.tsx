export default function Education() {
  const education = [
    {
      degree: "Electronics and Communication Engineering (B.E.ECE)",
      college: "Karpagam Institute of Technology",
      year: "2025 - 2029",
      score: "CGPA: 8.5 / 10",
    },
    {
      degree: "Higher Secondary",
      college: "Your School Name",
      year: "2023 - 2025",
      score: "Percentage: 88%",
    },
  ];

  return (
    <section className="section fade-up">
      <h2 className="heading">
        My <span className="gradient-text">Education</span>
      </h2>

      <div className="grid md:grid-cols-2 gap-8">
        {education.map((item, index) => (
          <div
            key={index}
            className="card hover:-translate-y-2 transition-all duration-300"
          >
            <h3 className="text-2xl font-bold text-white">
              {item.degree}
            </h3>

            <p className="text-blue-400 mt-2 font-medium">
              {item.college}
            </p>

            <div className="flex justify-between mt-6 text-gray-400">
              <span>{item.year}</span>

              <span>{item.score}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}