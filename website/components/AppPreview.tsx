export default function AppPreview() {
  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <h2 className="text-4xl font-bold text-black">
            Experience TraceHer
          </h2>

          <p className="mt-5 text-lg text-gray-600 max-w-3xl mx-auto">
            A simple, modern and intelligent interface designed to keep you safe
            wherever you are.
          </p>

        </div>

        <div className="mt-20 grid gap-10 md:grid-cols-3">

          {/* Phone 1 */}

          <div className="text-center">

            <div className="mx-auto h-[500px] w-[250px] rounded-[45px] bg-gradient-to-b from-pink-500 to-purple-700 shadow-2xl flex items-center justify-center">

              <h3 className="text-white text-3xl font-bold">
                Home
              </h3>

            </div>

            <h3 className="mt-6 text-2xl font-bold text-black">
              Dashboard
            </h3>

            <p className="mt-3 text-gray-600">
              Quick access to AI Safety Score, Safe Routes and Emergency tools.
            </p>

          </div>

          {/* Phone 2 */}

          <div className="text-center">

            <div className="mx-auto h-[500px] w-[250px] rounded-[45px] bg-gradient-to-b from-purple-700 to-pink-500 shadow-2xl flex items-center justify-center">

              <h3 className="text-white text-3xl font-bold">
                SOS
              </h3>

            </div>

            <h3 className="mt-6 text-2xl font-bold text-black">
              Emergency SOS
            </h3>

            <p className="mt-3 text-gray-600">
              Send alerts instantly with your live location to trusted contacts.
            </p>

          </div>

          {/* Phone 3 */}

          <div className="text-center">

            <div className="mx-auto h-[500px] w-[250px] rounded-[45px] bg-gradient-to-b from-pink-500 to-purple-700 shadow-2xl flex items-center justify-center">

              <h3 className="text-white text-3xl font-bold">
                Tracking
              </h3>

            </div>

            <h3 className="mt-6 text-2xl font-bold text-black">
              Live Journey
            </h3>

            <p className="mt-3 text-gray-600">
              Let guardians monitor your journey until you reach safely.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}