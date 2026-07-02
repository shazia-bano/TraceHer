export default function Stats() {
  return (
    <section className="bg-pink-600 py-20">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid gap-10 text-center md:grid-cols-4">

          <div>
            <h2 className="text-5xl font-bold text-white">24×7</h2>
            <p className="mt-3 text-pink-100">
              Emergency Assistance
            </p>
          </div>

          <div>
            <h2 className="text-5xl font-bold text-white">AI</h2>
            <p className="mt-3 text-pink-100">
              Powered Safety Analysis
            </p>
          </div>

          <div>
            <h2 className="text-5xl font-bold text-white">Live</h2>
            <p className="mt-3 text-pink-100">
              Journey Tracking
            </p>
          </div>

          <div>
            <h2 className="text-5xl font-bold text-white">112</h2>
            <p className="mt-3 text-pink-100">
              Emergency Support Ready
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}