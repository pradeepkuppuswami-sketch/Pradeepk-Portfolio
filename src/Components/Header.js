import { useState, useEffect } from "react";
import { Bars3Icon } from "@heroicons/react/24/solid";

export default function Header() {
const [isOpen, setIsOpen] = useState(false);
const [showHeader, setShowHeader] = useState(true);

useEffect(() => {
let lastScrollY = window.scrollY;

const handleScroll = () => {
  if (window.scrollY > lastScrollY) {
    setShowHeader(false); // scrolling down
  } else {
    setShowHeader(true); // scrolling up
  }

  lastScrollY = window.scrollY;
};

window.addEventListener("scroll", handleScroll);

return () => {
  window.removeEventListener("scroll", handleScroll);
};

}, []);

return (
<header
className={`fixed top-0 left-0 w-full z-50 bg-black/40 backdrop-blur-xl border-b border-blue-900/30 transition-transform duration-300 ${
        showHeader ? "translate-y-0" : "-translate-y-full"
      }`}
> <div className="w-full px-6 md:px-10 py-4 flex justify-between items-center">

      {/* Logo */}
    <a href="#home" className="text-white text-xl font-semibold">
      Pradeep K.
    </a>

    {/* Desktop Menu */}
    <nav className="hidden md:flex items-center gap-8">
      <a href="#about" className="text-gray-300 hover:text-white">About</a>
      <a href="#skills" className="text-gray-300 hover:text-white">Skills</a>
      <a href="#projects" className="text-gray-300 hover:text-white">Projects</a>
      <a href="#education" className="text-gray-300 hover:text-white">Education</a>
      <a href="#certificates" className="text-gray-300 hover:text-white">Certificates</a>
      <a href="#contact" className="text-gray-300 hover:text-white">Contact</a>

      <a
        href="/resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-xl text-white font-medium"
      >
        Resume
      </a>
    </nav>

    {/* Mobile Button */}
    <button
      className="md:hidden"
      onClick={() => setIsOpen(!isOpen)}
    >
      <Bars3Icon className="h-7 w-7 text-white" />
    </button>
  </div>

  {/* Mobile Menu */}
  {isOpen && (
    <nav className="md:hidden border-t border-blue-900 bg-black/95">
      <ul className="flex flex-col items-center py-6 gap-5">
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#education">Education</a></li>
        <li><a href="#certificates">Certificates</a></li>
        <li><a href="#contact">Contact</a></li>

        <li>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-600 px-5 py-2 rounded-xl text-white"
          >
            Resume
          </a>
        </li>
      </ul>
    </nav>
  )}
</header>

);
}
