export default function HowItWorks() {
  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">
          <h2 className="text-4xl font-bold text-black">
            How TraceHer Works
          </h2>

          <p className="mt-5 text-lg text-gray-600 max-w-3xl mx-auto">
            Three simple steps to stay connected, informed, and protected.
          </p>
        </div>

        <div className="mt-20 grid md:grid-cols-3 gap-10">

          {/* Step 1 */}
          <div className="text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-pink-600 text-3xl font-bold text-white">
              1
            </div>

            <h3 className="mt-8 text-2xl font-bold text-black">
              Create Your Account
            </h3>

            <p className="mt-4 text-gray-600 leading-7">
              Register securely, complete your profile, and add trusted guardians.
            </p>
          </div>

          {/* Step 2 */}
          <div className="text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-purple-700 text-3xl font-bold text-white">
              2
            </div>

            <h3 className="mt-8 text-2xl font-bold text-black">
              Start Your Journey
            </h3>

            <p className="mt-4 text-gray-600 leading-7">
              Enable live tracking, receive AI safety insights, and choose safer routes.
            </p>
          </div>

          {/* Step 3 */}
          <div className="text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-pink-600 text-3xl font-bold text-white">
              3
            </div>

            <h3 className="mt-8 text-2xl font-bold text-black">
              Stay Protected
            </h3>

            <p className="mt-4 text-gray-600 leading-7">
              In an emergency, instantly activate SOS and notify your trusted contacts.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}