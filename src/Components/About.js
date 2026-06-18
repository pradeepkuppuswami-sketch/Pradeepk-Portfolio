import { FaCode, FaBrain, FaRocket, FaShieldAlt } from "react-icons/fa";

export default function About() {
  return (
    <section
      id="about"
      className="bg-gradient-to-r from-black via-blue-950 to-black text-white px-6 md:px-16 py-20"
    >
      <div className="max-w-7xl mx-auto border border-blue-900 rounded-3xl p-8 md:p-14">

        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left Side */}
          <div>
            <h2 className="text-4xl font-bold text-blue-500 mb-8">
              About Me
            </h2>

            <p className="text-gray-300 leading-8 mb-6">
              I am a passionate Full-Stack Developer with a deep interest
              in Artificial Intelligence and Scalable Architecture.
              Currently pursuing my B.Tech in IT, I focus on creating
              systems that aren't just functional but high-performing.
            </p>

            <p className="text-gray-300 leading-8 mb-10">
              My journey in tech is driven by curiosity—from building secure
              marketplace platforms to developing AI models for real-time
              video authentication. I thrive at the intersection of logical
              backend design and modern frontend experiences.
            </p>

            <div className="flex gap-10">
              <div>
                <h3 className="text-5xl font-bold">3+</h3>
                <p className="text-gray-400 mt-2">
                  Core AI Projects
                </p>
              </div>

              <div className="border-l border-gray-700"></div>

              <div>
                <h3 className="text-5xl font-bold">15+</h3>
                <p className="text-gray-400 mt-2">
                  Tech Certs
                </p>
              </div>
            </div>
          </div>

          {/* Right Side Cards */}
          <div className="grid grid-cols-2 gap-6">

            <div className="group bg-gray-900/40 border border-gray-800 rounded-3xl p-8 text-center transition-all duration-300 hover:scale-110 hover:border-blue-500">
              <FaCode className="text-blue-500 text-4xl mx-auto mb-4" />
              <h3 className="font-semibold">Clean Code</h3>
            </div>

            <div className="group bg-gray-900/40 border border-gray-800 rounded-3xl p-8 text-center transition-all duration-300 hover:scale-110 hover:border-green-500">
              <FaBrain className="text-green-400 text-4xl mx-auto mb-4" />
              <h3 className="font-semibold">AI Focus</h3>
            </div>

            <div className="group bg-gray-900/40 border border-gray-800 rounded-3xl p-8 text-center transition-all duration-300 hover:scale-110 hover:border-yellow-500">
              <FaRocket className="text-yellow-400 text-4xl mx-auto mb-4" />
              <h3 className="font-semibold">Performance</h3>
            </div>

            <div className="group bg-gray-900/40 border border-gray-800 rounded-3xl p-8 text-center transition-all duration-300 hover:scale-110 hover:border-red-500">
              <FaShieldAlt className="text-red-400 text-4xl mx-auto mb-4" />
              <h3 className="font-semibold">Security</h3>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}