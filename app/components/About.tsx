export default function About() {
  return (
    <section className="section fade-up" id="about">
      <h2 className="heading">
        About <span className="gradient-text">Me</span>
      </h2>

      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* Left Side */}
        <div className="flex justify-center">
          <img
            src="/profile.jpg"
            alt="Profile"
            className="w-72 h-72 rounded-full object-cover border-4 border-blue-500 shadow-2xl hover:scale-105 transition duration-300"
          />
        </div>

        {/* Right Side */}
        <div className="card">
          <h3 className="text-3xl font-bold mb-5">
            Frontend Developer
          </h3>

          <p className="text-gray-300 leading-8">
            I'm a passionate Frontend Developer with experience in building
            modern, responsive, and user-friendly web applications using
            <span className="text-blue-400 font-semibold">
              {" "}Next.js
            </span>,
            <span className="text-blue-400 font-semibold">
              {" "}React.js
            </span>,
            <span className="text-blue-400 font-semibold">
              {" "}TypeScript
            </span>, and
            <span className="text-blue-400 font-semibold">
              {" "}Tailwind CSS
            </span>.
          </p>

          <p className="text-gray-300 mt-5 leading-8">
            I enjoy creating clean UI designs, reusable components, and
            interactive web experiences with modern animations. My goal is
            to build fast, accessible, and visually appealing websites.
          </p>

          <div className="grid grid-cols-2 gap-5 mt-8">
            <div className="bg-slate-800 rounded-xl p-5 text-center">
              <h4 className="text-3xl font-bold text-blue-400">10+</h4>
              <p className="text-gray-400 mt-2">
                Projects Completed
              </p>
            </div>

            <div className="bg-slate-800 rounded-xl p-5 text-center">
              <h4 className="text-3xl font-bold text-blue-400">1+</h4>
              <p className="text-gray-400 mt-2">
                Years Learning
              </p>
            </div>

            <div className="bg-slate-800 rounded-xl p-5 text-center">
              <h4 className="text-3xl font-bold text-blue-400">8+</h4>
              <p className="text-gray-400 mt-2">
                Technologies
              </p>
            </div>

            <div className="bg-slate-800 rounded-xl p-5 text-center">
              <h4 className="text-3xl font-bold text-blue-400">100%</h4>
              <p className="text-gray-400 mt-2">
                Passion & Dedication
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}