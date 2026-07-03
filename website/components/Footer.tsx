"use client";
import { Globe, Mail, Heart } from "lucide-react";
import toast from "react-hot-toast";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-gray-950 text-white"
    >
      <div className="mx-auto max-w-7xl px-6 py-16">

        <div className="grid gap-12 md:grid-cols-4">

          {/* Brand */}
          <div>

            <h2 className="text-3xl font-bold">
              <span className="text-pink-500">Trace</span>
              <span className="text-white">Her</span>
            </h2>

            <p className="mt-5 leading-7 text-gray-400">
              Empowering women through intelligent safety technology,
              real-time protection, and AI-powered assistance.
            </p>

            {/* GitHub */}
            <div className="mt-6">
              <a
                href="https://github.com/Shazia63khan/TraceHer"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-full bg-gray-800 px-5 py-3 font-medium transition-all duration-300 hover:scale-105 hover:bg-pink-600"
              >
                <Globe size={20} />
                View on GitHub
              </a>
            </div>

          </div>

          {/* Quick Links */}
          <div>

            <h3 className="text-xl font-semibold">
              Quick Links
            </h3>

            <ul className="mt-5 space-y-3 text-gray-400">

              <li>
                <a href="#home" className="transition hover:text-pink-500">
                  Home
                </a>
              </li>

              <li>
                <a href="#about" className="transition hover:text-pink-500">
                  About
                </a>
              </li>

              <li>
                <a href="#features" className="transition hover:text-pink-500">
                  Features
                </a>
              </li>

              <li>
                <a href="#resources" className="transition hover:text-pink-500">
                  Resources
                </a>
              </li>

            </ul>

          </div>

          {/* Resources */}
          <div>

            <h3 className="text-xl font-semibold">
              Resources
            </h3>

            <ul className="mt-5 space-y-3 text-gray-400">

              <li>
                <a href="#resources" className="transition hover:text-pink-500">
                  Safety Tips
                </a>
              </li>

              <li>
                <a href="#resources" className="transition hover:text-pink-500">
                  Legal Rights
                </a>
              </li>

              <li>
                <a href="#resources" className="transition hover:text-pink-500">
                  Emergency Contacts
                </a>
              </li>

              <li>
                <a href="#resources" className="transition hover:text-pink-500">
                  FAQs
                </a>
              </li>

            </ul>

          </div>

          {/* Contact */}
          <div>

            <h3 className="text-xl font-semibold">
              Contact
            </h3>

            <div className="mt-5 flex items-center gap-3 text-gray-400">
              <Mail size={18} />
              <span>traceher.app@gmail.com</span>
            </div>

            <button
              onClick={() => {
                navigator.clipboard.writeText("traceher.app@gmail.com");
                toast.success("Email copied!");
              }}
              className="mt-4 rounded-full bg-pink-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-pink-700"
            >
              Copy Email
            </button>

            <p className="mt-5 text-gray-400">
              AI-Powered Women's Safety Platform
            </p>

          </div>
        </div>

        {/* Emergency Helplines */}
        {/* Emergency Helplines */}
        <div className="mt-12 rounded-2xl border border-pink-500/20 bg-gray-900 p-6">

          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

            <div>
              <h3 className="text-2xl font-bold text-white">
                Emergency Helplines
              </h3>

              <p className="mt-2 text-gray-400">
                Keep these official emergency numbers handy whenever you travel.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">

              <div className="rounded-xl border border-pink-500/20 bg-gray-800 px-5 py-4 text-center transition hover:border-pink-500 hover:bg-gray-700">
                <p className="text-xs uppercase tracking-wide text-gray-400">
                  Emergency
                </p>
                <h4 className="mt-1 text-2xl font-bold text-pink-500">
                  112
                </h4>
              </div>

              <div className="rounded-xl border border-pink-500/20 bg-gray-800 px-5 py-4 text-center transition hover:border-pink-500 hover:bg-gray-700">
                <p className="text-xs uppercase tracking-wide text-gray-400">
                  Women
                </p>
                <h4 className="mt-1 text-2xl font-bold text-pink-500">
                  181
                </h4>
              </div>

              <div className="rounded-xl border border-pink-500/20 bg-gray-800 px-5 py-4 text-center transition hover:border-pink-500 hover:bg-gray-700">
                <p className="text-xs uppercase tracking-wide text-gray-400">
                  Police
                </p>
                <h4 className="mt-1 text-2xl font-bold text-pink-500">
                  100
                </h4>
              </div>

              <div className="rounded-xl border border-pink-500/20 bg-gray-800 px-5 py-4 text-center transition hover:border-pink-500 hover:bg-gray-700">
                <p className="text-xs uppercase tracking-wide text-gray-400">
                  Ambulance
                </p>
                <h4 className="mt-1 text-2xl font-bold text-pink-500">
                  108
                </h4>
              </div>

            </div>

          </div>

        </div>
        {/* Bottom */}
        <div className="mt-12 border-t border-gray-800 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">

            <p className="text-center text-gray-500 md:text-left">
              © {new Date().getFullYear()} TraceHer. All Rights Reserved.
            </p>

            <p className="flex items-center gap-2 text-gray-500">
              <span>Made with</span>

              <Heart className="h-4 w-4 fill-pink-500 text-pink-500" />

              <span>for Women's Safety</span>
            </p>

          </div>

        </div>
      </div>
    </footer >
  );
}

