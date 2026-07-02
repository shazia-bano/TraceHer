import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">

        <div className="grid gap-10 md:grid-cols-4">

          {/* Brand */}
          <div>
            <h2 className="text-3xl font-bold text-pink-500">
              TraceHer
            </h2>

            <p className="mt-5 leading-7 text-gray-400">
              Empowering women through real-time protection and AI-powered assistance.
            </p>

            <p className="mt-4 text-sm text-gray-500">
              Where Safety Meets Intelligence
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold">Quick Links</h3>

            <ul className="mt-5 space-y-3 text-gray-400">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/features">Features</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-xl font-semibold">Resources</h3>

            <ul className="mt-5 space-y-3 text-gray-400">
              <li>Safety Tips</li>
              <li>Legal Rights</li>
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-semibold">Contact</h3>

            <a
              href="mailto:traceher.app@gmail.com"
              className="mt-5 block text-gray-400 hover:text-white transition"
            >
              traceher.app@gmail.com
            </a>

            <p className="mt-3 text-gray-500">
              AI Powered Women's Safety Platform
            </p>

            {/* Social */}
            

          </div>

        </div>

        {/* Bottom */}
        <div className="mt-12 border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
          © 2026 TraceHer. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}