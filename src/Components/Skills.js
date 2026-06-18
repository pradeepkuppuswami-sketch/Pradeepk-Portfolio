import { FaCode, FaServer, FaTools } from "react-icons/fa";

export default function Skills() {
return ( <section
   id="skills"
   className="bg-gradient-to-r from-black via-blue-950 to-black text-white px-6 md:px-16 py-20"
 > <div className="max-w-7xl mx-auto">
    <h2 className="text-4xl md:text-5xl font-bold text-center mb-14">
      Skills & Technologies
    </h2>

    <div className="grid md:grid-cols-3 gap-8">

      {/* Frontend */}
      <div className="group bg-gray-900/20 border border-blue-900 rounded-3xl p-8 hover:scale-105 transition-all duration-500 hover:shadow-[0_0_25px_rgba(59,130,246,0.3)]">

        <div className="flex items-center gap-3 mb-8">
          <FaCode className="text-blue-500 text-xl" />
          <h3 className="text-2xl font-semibold text-blue-400">
            Frontend
          </h3>
        </div>

        <div className="space-y-6">

          <div>
            <div className="flex justify-between text-sm mb-2">
              <span>HTML</span>
              <span>95%</span>
            </div>
            <div className="h-2 bg-gray-800 rounded-full">
              <div className="h-2 w-[95%] bg-blue-500 rounded-full"></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-sm mb-2">
              <span>CSS</span>
              <span>90%</span>
            </div>
            <div className="h-2 bg-gray-800 rounded-full">
              <div className="h-2 w-[90%] bg-blue-500 rounded-full"></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-sm mb-2">
              <span>JavaScript</span>
              <span>85%</span>
            </div>
            <div className="h-2 bg-gray-800 rounded-full">
              <div className="h-2 w-[85%] bg-blue-500 rounded-full"></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-sm mb-2">
              <span>React JS</span>
              <span>80%</span>
            </div>
            <div className="h-2 bg-gray-800 rounded-full">
              <div className="h-2 w-[80%] bg-blue-500 rounded-full"></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-sm mb-2">
              <span>Tailwind CSS</span>
              <span>85%</span>
            </div>
            <div className="h-2 bg-gray-800 rounded-full">
              <div className="h-2 w-[85%] bg-blue-500 rounded-full"></div>
            </div>
          </div>

        </div>
      </div>

      {/* Backend */}
      <div className="group bg-gray-900/20 border border-green-900 rounded-3xl p-8 hover:scale-105 transition-all duration-500 hover:shadow-[0_0_25px_rgba(34,197,94,0.3)]">

        <div className="flex items-center gap-3 mb-8">
          <FaServer className="text-green-500 text-xl" />
          <h3 className="text-2xl font-semibold text-green-400">
            Backend
          </h3>
        </div>

        <div className="space-y-6">

          <div>
            <div className="flex justify-between text-sm mb-2">
              <span>Java</span>
              <span>85%</span>
            </div>
            <div className="h-2 bg-gray-800 rounded-full">
              <div className="h-2 w-[85%] bg-green-500 rounded-full"></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-sm mb-2">
              <span>Spring Boot</span>
              <span>80%</span>
            </div>
            <div className="h-2 bg-gray-800 rounded-full">
              <div className="h-2 w-[80%] bg-green-500 rounded-full"></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-sm mb-2">
              <span>REST API</span>
              <span>75%</span>
            </div>
            <div className="h-2 bg-gray-800 rounded-full">
              <div className="h-2 w-[75%] bg-green-500 rounded-full"></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-sm mb-2">
              <span>MySQL</span>
              <span>80%</span>
            </div>
            <div className="h-2 bg-gray-800 rounded-full">
              <div className="h-2 w-[80%] bg-green-500 rounded-full"></div>
            </div>
          </div>

        </div>
      </div>

      {/* Tools */}
      <div className="group bg-gray-900/20 border border-yellow-900 rounded-3xl p-8 hover:scale-105 transition-all duration-500 hover:shadow-[0_0_25px_rgba(234,179,8,0.3)]">

        <div className="flex items-center gap-3 mb-8">
          <FaTools className="text-yellow-500 text-xl" />
          <h3 className="text-2xl font-semibold text-yellow-400">
            Tools
          </h3>
        </div>

        <div className="space-y-6">

          <div>
            <div className="flex justify-between text-sm mb-2">
              <span>Git</span>
              <span>85%</span>
            </div>
            <div className="h-2 bg-gray-800 rounded-full">
              <div className="h-2 w-[85%] bg-yellow-500 rounded-full"></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-sm mb-2">
              <span>GitHub</span>
              <span>90%</span>
            </div>
            <div className="h-2 bg-gray-800 rounded-full">
              <div className="h-2 w-[90%] bg-yellow-500 rounded-full"></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-sm mb-2">
              <span>Postman</span>
              <span>80%</span>
            </div>
            <div className="h-2 bg-gray-800 rounded-full">
              <div className="h-2 w-[80%] bg-yellow-500 rounded-full"></div>
            </div>
          </div>

        </div>
      </div>

    </div>
  </div>
</section>
);
}
