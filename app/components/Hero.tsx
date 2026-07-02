"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6 pt-24"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="space-y-6 fade-up">
          <p className="text-blue-400 text-lg font-semibold tracking-widest uppercase">
            Welcome to My Portfolio
          </p>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
            Hi, I'm{" "}
            <span className="gradient-text">Sritharani</span>
          </h1>

          <h2 className="text-2xl md:text-3xl text-gray-300 font-semibold">
            Frontend Developer
          </h2>

          <p className="text-gray-400 text-lg leading-8 max-w-xl">
            I build modern, responsive, and high-performance web applications
            using <span className="text-blue-400">Next.js</span>,
            <span className="text-blue-400"> React</span>,
            <span className="text-blue-400"> TypeScript</span>, and
            <span className="text-blue-400"> Tailwind CSS</span>. I enjoy
            creating beautiful user interfaces with smooth animations and great
            user experiences.
          </p>

          <div className="flex flex-wrap gap-5 pt-4">
            <a href="#projects" className="btn">
              View Projects
            </a>

            <a
              href="/resume.pdf"
              download
              className="px-8 py-3 border border-blue-500 rounded-full hover:bg-blue-600 transition duration-300"
            >
              Download CV
            </a>
          </div>

          <div className="flex gap-6 pt-6 text-gray-400">
            <a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400 transition"
            >
              GitHub
            </a>

            <a
              href="https://linkedin.com/in/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400 transition"
            >
              LinkedIn
            </a>

            <a
              href="mailto:yourname@gmail.com"
              className="hover:text-blue-400 transition"
            >
              Email
            </a>
          </div>
        </div>

        {/* Right Content */}
        <div className="flex justify-center fade-up">
          <div className="relative">
            {/* Glow Effect */}
            <div className="absolute inset-0 rounded-full bg-blue-500/20 blur-3xl animate-pulse"></div>

            <Image
              src="/profile.jpg"
              alt="Profile"
              width={380}
              height={380}
              priority
              className="relative rounded-full border-4 border-blue-500 object-cover shadow-2xl float"
            />
          </div>
        </div>
      </div>
    </section>
  );
}