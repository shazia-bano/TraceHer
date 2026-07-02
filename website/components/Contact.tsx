export default function Contact() {
  return (
    <section id="contact" className="bg-pink-50 py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center">
          <h2 className="text-4xl font-bold text-black">
            Get in Touch
          </h2>

          <p className="mt-5 text-lg text-gray-600 max-w-2xl mx-auto">
            Have questions, feedback, or partnership ideas? We'd love to hear from you.
          </p>
        </div>

        {/* Content */}
        <div className="mt-16 grid gap-12 lg:grid-cols-2">

          {/* Left Side */}
          <div>
            <h3 className="text-2xl font-bold text-black">
              Contact Information
            </h3>

            <div className="mt-8 space-y-8">

              {/* Email */}
              <div>
                <p className="font-semibold text-pink-600">Email</p>

                <a
                  href="mailto:traceher.app@gmail.com"
                  className="text-gray-700 hover:text-pink-600 transition"
                >
                  traceher.app@gmail.com
                </a>
              </div>

              {/* Support */}
              <div>
                <p className="font-semibold text-pink-600">
                  Support
                </p>

                <p className="text-gray-700">
                  TraceHer is designed to support users 24/7 through the mobile application.
                </p>
              </div>

              {/* Partnerships */}
              <div>
                <p className="font-semibold text-pink-600">
                  Partnerships
                </p>

                <p className="text-gray-700">
                  For collaborations, media inquiries, or partnerships, please contact us via email.
                </p>
              </div>

            </div>
          </div>

          {/* Right Side */}
          <div className="rounded-3xl bg-white p-8 shadow-lg">

            <input
              type="text"
              placeholder="Your Name"
             className="mb-5 w-full rounded-xl border border-gray-300 p-4 text-black placeholder:text-gray-500 outline-none transition focus:border-pink-500"
            />

            <input
              type="email"
              placeholder="Your Email"
             className="mb-5 w-full rounded-xl border border-gray-300 p-4 text-black placeholder:text-gray-500 outline-none transition focus:border-pink-500"
            />

            <textarea
              rows={5}
              placeholder="Your Message"
              className="mb-5 w-full rounded-xl border border-gray-300 p-4 text-black placeholder:text-gray-500 outline-none transition focus:border-pink-500"
            ></textarea>

            <button className="w-full rounded-xl bg-pink-600 py-4 font-semibold text-white transition hover:bg-pink-700">
              Send Message
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}