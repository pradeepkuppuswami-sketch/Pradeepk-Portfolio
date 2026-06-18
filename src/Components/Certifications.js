import { FaJava, FaRobot, FaBrain } from "react-icons/fa";

export default function Certifications() {
const certificates = [
{
title: "SAP ABAP Fundamentals",
issuer: "Board Infinity",
icon: <FaJava className="text-blue-500 text-2xl" />,
link: "/certificates/sap-abap.pdf",
color: "blue",
},
{
title: "Full Stack Java",
issuer: "Board Infinity",
icon: <FaJava className="text-green-500 text-2xl" />,
link: "/certificates/fullstack-java.pdf",
color: "green",
},
{
title: "Generative AI",
issuer: "DeepLearning.AI",
icon: <FaRobot className="text-yellow-500 text-2xl" />,
link: "/certificates/generative-ai.png",
color: "yellow",
},
{
title: "AI Prompting",
issuer: "DeepLearning.AI",
icon: <FaBrain className="text-pink-400 text-2xl" />,
link: "/certificates/ai-prompting.png",
color: "pink",
},
];

return ( <section
   id="certificates"
   className="bg-gradient-to-r from-black via-blue-950 to-black text-white py-20 px-6 md:px-16"
 > <div className="max-w-7xl mx-auto">
    <h2 className="text-4xl md:text-5xl font-bold text-center mb-14">
      Certifications
    </h2>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

      {certificates.map((cert, index) => (
        <a
          key={index}
          href={cert.link}
          target="_blank"
          rel="noopener noreferrer"
          className="group bg-gray-900/20 border border-blue-900 rounded-2xl p-6 hover:scale-105 transition-all duration-500 hover:shadow-[0_0_25px_rgba(59,130,246,0.3)]"
        >
          <div className="mb-5">
            {cert.icon}
          </div>

          <h3 className="font-semibold text-lg mb-2">
            {cert.title}
          </h3>

          <p className="text-gray-400 text-sm">
            {cert.issuer}
          </p>
        </a>
      ))}

    </div>
  </div>
</section>

);
}
