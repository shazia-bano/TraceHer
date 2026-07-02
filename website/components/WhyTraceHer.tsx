export default function WhyTraceHer() {
  return (
    <section id="about" className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">
          <h2 className="text-4xl font-bold text-gray-900">
            Why Choose TraceHer?
          </h2>

          <p className="mt-5 text-gray-600 max-w-3xl mx-auto text-lg">
            TraceHer is more than just an emergency application. It combines
            Artificial Intelligence, real-time location services and smart
            safety features to help women stay aware, connected and protected
            wherever they go.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          <div className="rounded-2xl border p-8 shadow-sm hover:shadow-lg transition">
            <div className="text-5xl">🛡️</div>
            <h3 className="mt-5 text-xl font-bold text-black">Smart Protection</h3>
            <p className="mt-3 text-gray-600">
              AI-powered safety features that help users stay protected before
              and during emergencies.
            </p>
          </div>

          <div className="rounded-2xl border p-8 shadow-sm hover:shadow-lg transition">
            <div className="text-5xl">📍</div>
            <h3 className="mt-5 text-xl font-bold text-black">Live Tracking</h3>
            <p className="mt-3 text-gray-600">
              Share your journey with trusted contacts and receive timely
              assistance whenever needed.
            </p>
          </div>

          <div className="rounded-2xl border p-8 shadow-sm hover:shadow-lg transition">
            <div className="text-5xl">🤖</div>
            <h3 className="mt-5 text-xl font-bold text-black">AI Assistance</h3>
            <p className="mt-3 text-gray-600">
              Get safety guidance, travel recommendations and emergency support
              powered by AI.
            </p>
          </div>

          <div className="rounded-2xl border p-8 shadow-sm hover:shadow-lg transition">
            <div className="text-5xl">🚨</div>
            <h3 className="mt-5 text-xl font-bold text-black">Emergency SOS</h3>
            <p className="mt-3 text-gray-600">
              Instantly notify trusted contacts and emergency services with your
              live location.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}