export default function Education() {
return ( <section
   id="education"
   className="bg-gradient-to-r from-black via-blue-950 to-black text-white py-20 px-6 md:px-16"
 > <div className="max-w-5xl mx-auto">
    {/* Heading */}
    <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
      Academic Journey
    </h2>

    {/* Timeline */}
    <div className="relative">

      {/* Vertical Line */}
      <div className="absolute left-5 top-0 h-full w-[2px] bg-blue-900"></div>

      {/* Timeline Dot */}
      <div className="absolute left-0 top-8 w-10 h-10 rounded-full border-4 border-blue-500 bg-black shadow-[0_0_20px_#3b82f6]"></div>

      {/* Education Card */}
      <div className="ml-16 group bg-gray-900/20 border border-blue-900 rounded-2xl p-8 transition-all duration-500 hover:scale-[1.02] hover:border-blue-500 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]">

        <div className="flex gap-3 mb-5">
          <span className="bg-blue-600/20 text-blue-400 text-xs px-4 py-2 rounded-full">
            2022
          </span>

          <span className="bg-blue-600/20 text-blue-400 text-xs px-4 py-2 rounded-full">
            2026
          </span>
        </div>

        <h3 className="text-3xl font-bold mb-3">
          B.Tech Information Technology
        </h3>

        <p className="text-lg text-gray-300 mb-6">
          King's Engineering College
        </p>

        <div className="border-l-2 border-gray-700 pl-4">
          <p className="italic text-gray-400 leading-8">
            Focusing on high-performance systems, full-stack
            web development, Artificial Intelligence,
            Machine Learning, Cyber Security and modern
            software engineering methodologies.
          </p>
        </div>

      </div>

    </div>
  </div>
</section>

);
}
