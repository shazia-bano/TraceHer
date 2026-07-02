export default function AITechnology() {
  return (
    <section className="bg-gradient-to-r from-pink-50 via-white to-purple-50 py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">
          <h2 className="text-4xl font-bold text-black">
            Powered by Artificial Intelligence
          </h2>

          <p className="mt-5 max-w-3xl mx-auto text-lg text-gray-600">
            TraceHer uses AI to enhance awareness, recommend safer decisions,
            and provide intelligent assistance during emergencies.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2">

          <div className="rounded-3xl bg-white p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-black">
              AI Safety Risk Score
            </h3>

            <p className="mt-4 leading-7 text-gray-600">
              Analyze nearby reports, time of day and community insights to
              estimate the safety level of an area.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-black">
              Smart Route Recommendation
            </h3>

            <p className="mt-4 leading-7 text-gray-600">
              Instead of only suggesting the shortest route, TraceHer compares
              safer alternatives using AI-powered analysis.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-black">
              AI Safety Assistant
            </h3>

            <p className="mt-4 leading-7 text-gray-600">
              Get instant guidance, emergency instructions and personalized
              safety recommendations through an AI-powered assistant.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-black">
              Personalized Safety Tips
            </h3>

            <p className="mt-4 leading-7 text-gray-600">
              Receive daily safety tips based on your preferences, travel
              habits and awareness needs.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}