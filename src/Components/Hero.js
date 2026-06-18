import profileImage from "../Assets/sympoosiyam.jpg";
import { FaGithub } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-gradient-to-r from-black via-blue-950 to-black text-white flex flex-col md:flex-row items-center justify-between px-8 md:px-20 py-16"
    >
      {/* Left Content */}
      <div className="max-w-xl">
        <span className="inline-block border border-blue-500 text-blue-400 text-xs px-4 py-1 rounded-full mb-6">
          AVAILABLE FOR OPPORTUNITIES
        </span>

        <h1 className="text-5xl md:text-7xl font-bold leading-tight">
          Pradeep K.
          <br />
          <span className="text-blue-500">Developer</span>
        </h1>

        <p className="text-gray-300 mt-6 text-lg">
          Building scalable web applications, intelligent systems, and
          innovative digital experiences. Specializing in high-fidelity
          engineering and AI-driven solutions.
        </p>

        {/* Buttons */}
        <div className="flex gap-4 mt-8">
          <a
            href="https://github.com/pradeepkuppuswami-sketch"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-medium transition duration-300"
          >
            <FaGithub size={20} />
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/k-pradeep-8b2a40395/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 border border-gray-600 hover:border-blue-500 hover:text-blue-400 px-6 py-3 rounded-lg font-medium transition duration-300"
          >
            <FaLinkedin size={20} />
            LinkedIn
          </a>
        </div>
      </div>

      {/* Right Image */}
      <div className="mt-12 md:mt-0">
        <img
          src={profileImage}
          alt="Pradeep K"
          className="w-80 md:w-96 rounded-2xl shadow-2xl object-cover"
        />
      </div>
    </section>
  );
}