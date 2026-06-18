import deepFakeImage from "../Assets/Deep Fake.png";
import puppyImage from "../Assets/Puppy Market Place.png";
import mobileProjectImage from "../Assets/Final Year.jpeg";
export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-gradient-to-r from-black via-blue-950 to-black text-white px-6 md:px-16 py-20"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold mb-12">
          Featured Projects
        </h2>

        {/* Deep Fake Detection */}
        <div className="group grid md:grid-cols-2 overflow-hidden rounded-3xl border border-blue-900 bg-gray-900/20 backdrop-blur-sm mb-10 transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(59,130,246,0.4)]">

          <div className="p-8 md:p-12 flex flex-col justify-center">
            <span className="w-fit bg-blue-600/20 text-blue-400 border border-blue-500 px-4 py-2 rounded-full text-xs font-semibold mb-6">
              AI & SECURITY
            </span>

            <h3 className="text-4xl font-bold mb-4">
              Deep Fake Detection
            </h3>

            <p className="text-gray-300 leading-8 mb-8">
              A robust system designed to detect synthesized media using deep
              learning. Developed during an intensive hackathon focusing on
              identifying frame inconsistencies and biometric anomalies.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <span className="text-blue-400 text-sm font-semibold">PYTHON</span>
              <span className="text-blue-400 text-sm font-semibold">TENSORFLOW</span>
              <span className="text-blue-400 text-sm font-semibold">OPENCV</span>
            </div>

            <div className="flex gap-4 flex-wrap">
              <a
                href="https://github.com/pradeepkuppuswami-sketch"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-lg transition"
              >
                View Project on GitHub
              </a>

              <button className="border border-gray-700 hover:border-blue-500 px-5 py-3 rounded-lg transition">
                Case Study
              </button>
            </div>
          </div>

          <div className="overflow-hidden">
            <img
              src={deepFakeImage}
              alt="Deep Fake Detection"
              className="w-full h-full object-contain bg-black transition-all duration-700 group-hover:scale-105"
            />
          </div>
        </div>

        {/* Bottom Projects */}
        <div className="grid md:grid-cols-2 gap-8">

          {/* Puppy Marketplace */}
          <div className="group bg-gray-900/20 border border-blue-900 rounded-3xl p-6 transition-all duration-500 hover:scale-105 hover:shadow-[0_0_25px_rgba(59,130,246,0.3)]">

            <div className="flex justify-end gap-2 mb-4">
              <div className="w-2 h-2 rounded-full bg-green-400"></div>
              <div className="w-2 h-2 rounded-full bg-blue-400"></div>
            </div>

            <h3 className="text-3xl font-semibold mb-4">
              Puppy Market Place
            </h3>

            <p className="text-gray-300 mb-6">
              A secure end-to-end full-stack platform for pet adoption and
              supplies, featuring real-time inventory and payment integration.
            </p>

            <img
              src={puppyImage}
              alt="Puppy Marketplace"
              className="rounded-2xl w-full h-52 object-cover transition-all duration-700 group-hover:scale-105"
            />

            <div className="flex gap-4 mt-6 text-sm font-semibold">
              <span className="text-green-400">SPRING BOOT</span>
              <span className="text-blue-400">REACT</span>
            </div>
          </div>

          {/* Instruction Detection */}
          <div className="group bg-gray-900/20 border border-blue-900 rounded-3xl p-6 transition-all duration-500 hover:scale-105 hover:shadow-[0_0_25px_rgba(59,130,246,0.3)]">

            <div className="flex justify-end gap-2 mb-4">
              <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
              <div className="w-2 h-2 rounded-full bg-red-300"></div>
            </div>

            <h3 className="text-3xl font-semibold mb-4">
              Instruction Detection
            </h3>

            <p className="text-gray-300 mb-6">
              AI-powered mobile intrusion detection and prevention system
              using Cyber Security and Machine Learning for identifying
              threats, malware activities and suspicious behaviour.
            </p>

            <img
              src={mobileProjectImage}
              alt="Instruction Detection"
              className="rounded-2xl w-full h-52 object-contain bg-black"
            />

            <div className="flex gap-4 mt-6 text-sm font-semibold">
              <span className="text-yellow-400">AI MODEL</span>
              <span className="text-orange-400">REAL-TIME</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}