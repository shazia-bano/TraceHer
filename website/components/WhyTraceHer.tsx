import {
  ShieldCheck,
  MapPinned,
  Bot,
  Siren,
} from "lucide-react";

export default function WhyTraceHer() {
  return (
    <section id="about" className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">
          <h2 className="text-4xl font-bold text-gray-900">
            Why Choose TraceHer?
          </h2>

          <p className="mt-5 text-gray-600 max-w-3xl mx-auto text-lg">
            TraceHer is an AI-powered women's safety platform designed to provide confidence, awareness, and protection. By combining intelligent technology with real-time safety features, it helps users make safer decisions and stay connected during every journey.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          <div className="rounded-2xl border p-8 shadow-sm hover:shadow-lg transition">
            <ShieldCheck className="h-10 w-10 text-pink-600" />
            <h3 className="mt-5 text-xl font-bold text-black">Smart Protection</h3>
            <p className="mt-3 text-gray-600">
             Advanced AI continuously analyzes safety conditions and provides proactive alerts to help you avoid risks before they become emergencies.
            </p>
          </div>

          <div className="rounded-2xl border p-8 shadow-sm hover:shadow-lg transition">
            <MapPinned className="h-10 w-10 text-pink-600" />
            <h3 className="mt-5 text-xl font-bold text-black">Live Tracking</h3>
            <p className="mt-3 text-gray-600">
             Share your live location with trusted guardians so they can monitor your journey and receive instant updates whenever needed.
            </p>
          </div>

          <div className="rounded-2xl border p-8 shadow-sm hover:shadow-lg transition">
            <Bot className="h-10 w-10 text-pink-600" />
            <h3 className="mt-5 text-xl font-bold text-black">AI Assistance</h3>
            <p className="mt-3 text-gray-600">
             Receive intelligent safety guidance, emergency instructions, and personalized recommendations through an AI-powered assistant.
            </p>
          </div>

          <div className="rounded-2xl border p-8 shadow-sm hover:shadow-lg transition">
            <Siren className="h-10 w-10 text-pink-600" />
            <h3 className="mt-5 text-xl font-bold text-black">Emergency SOS</h3>
            <p className="mt-3 text-gray-600">
              Send your live location to trusted contacts instantly and quickly reach emergency assistance with a single tap.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}