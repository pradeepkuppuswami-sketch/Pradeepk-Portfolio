import { SiGmail } from "react-icons/si";
import { FaGithub } from "react-icons/fa";
import { TfiLinkedin } from "react-icons/tfi";

export default function Footer() {
return ( <footer className="bg-gradient-to-r from-black via-blue-950 to-black text-white border-t border-blue-900">

  <div className="max-w-7xl mx-auto px-6 md:px-10 py-8">

    <div className="flex flex-col md:flex-row justify-between items-center gap-6">

      {/* Left */}
      <div>
        <h3 className="text-2xl font-bold">
          Pradeep K.
        </h3>
      </div>

      {/* Center */}
      <div className="text-center text-gray-400 text-sm">
        © 2026 Pradeep K. Built with Passion & Precision.
      </div>

      {/* Right */}
      <div className="flex items-center gap-6">

        <a
          href="https://github.com/pradeepkuppuswami-sketch"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 hover:text-blue-400 hover:scale-110 transition-all duration-300"
        >
          <FaGithub size={20} />
          <span>GitHub</span>
        </a>

        <a
          href="https://www.linkedin.com/in/k-pradeep-8b2a40395/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 hover:text-blue-400 hover:scale-110 transition-all duration-300"
        >
          <TfiLinkedin size={20} />
          <span>LinkedIn</span>
        </a>

        <a
          href="mailto:pradeepkuppuswami@gmail.com"
          className="flex items-center gap-2 hover:text-red-400 hover:scale-110 transition-all duration-300"
        >
          <SiGmail size={20} />
          <span>Gmail</span>
        </a>

      </div>

    </div>

  </div>

</footer>
);
}
