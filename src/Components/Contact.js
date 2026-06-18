import { FaWhatsappSquare } from "react-icons/fa";
import { SiGmail } from "react-icons/si";

export default function Contact() {
return ( <section
   id="contact"
   className="bg-gradient-to-r from-black via-blue-950 to-black text-white px-6 md:px-16 py-20"
 > <div className="max-w-7xl mx-auto border border-blue-900 rounded-3xl p-8 md:p-14">

    <div className="grid md:grid-cols-2 gap-12 items-center">

      {/* Left Side */}
      <div>
        <h2 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
          Let's build
          <br />
          something
          <br />
          <span className="text-blue-500 italic">
            extraordinary
          </span>
        </h2>

        <p className="text-gray-300 leading-8 mb-10 max-w-md">
          Have a project in mind or just want to say hi?
          I'm always open to discussing new opportunities
          and technical challenges.
        </p>

        <div className="flex gap-4">

          <a
            href="https://wa.me/916374961939"
            target="_blank"
            rel="noopener noreferrer"
            className="w-14 h-14 rounded-xl border border-gray-700 flex items-center justify-center bg-gray-900/40 hover:scale-110 hover:border-green-500 transition-all duration-300"
          >
            <FaWhatsappSquare
              size={28}
              className="text-green-500"
            />
          </a>

          <a
            href="mailto:pradeepkuppuswami@gmail.com"
            className="w-14 h-14 rounded-xl border border-gray-700 flex items-center justify-center bg-gray-900/40 hover:scale-110 hover:border-red-500 transition-all duration-300"
          >
            <SiGmail
              size={24}
              className="text-red-400"
            />
          </a>

        </div>
      </div>

      {/* Right Side Form */}
      <div className="bg-gray-900/40 rounded-3xl p-8 border border-gray-800">

        <form className="space-y-6">

          <div>
            <input
              type="text"
              placeholder="Full Name"
              className="w-full bg-transparent border-b border-gray-700 py-3 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <input
              type="email"
              placeholder="Email Address"
              className="w-full bg-transparent border-b border-gray-700 py-3 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <textarea
              rows="4"
              placeholder="Your Message"
              className="w-full bg-transparent border-b border-gray-700 py-3 outline-none focus:border-blue-500 resize-none"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 py-4 rounded-xl font-semibold transition-all duration-300"
          >
            Send Message ►
          </button>

        </form>

      </div>

    </div>
  </div>
</section>
);
}
