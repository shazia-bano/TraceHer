import {
  ShieldCheck,
  Siren,
  Map,
  MapPin,
  Users,
  Bot,
  Megaphone,
  Hospital,
  ArrowRight,
} from "lucide-react";

export default function Features() {
  const features = [
    {
      title: "Emergency SOS",
      description:
        "Instantly alert trusted contacts and emergency services with one tap.",
      icon: Siren,
    },
    {
      title: "AI Safety Score",
      description:
        "Estimate the safety level of an area using AI-powered analysis.",
      icon: ShieldCheck,
    },
    {
      title: "Safe Route",
      description:
        "Choose the safest route instead of only the shortest route.",
      icon: Map,
    },
    {
      title: "Journey Tracking",
      description:
        "Share your live journey and notify guardians automatically.",
      icon: MapPin,
    },
    {
      title: "Guardian Alerts",
      description:
        "Keep trusted contacts updated during every journey.",
      icon: Users,
    },
    {
      title: "AI Safety Assistant",
      description:
        "Get emergency guidance, travel advice and safety recommendations.",
      icon: Bot,
    },
    {
      title: "Community Reports",
      description:
        "View verified safety reports shared by the community.",
      icon: Megaphone,
    },
    {
      title: "Nearby Help",
      description:
        "Locate nearby police stations, hospitals and emergency services.",
      icon: Hospital,
    },
  ];

  return (
    <section id="features" className="bg-gradient-to-b from-pink-50 to-white py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">
          <h2 className="text-4xl font-bold text-black">
            Powerful Features
          </h2>

          <p className="mt-5 max-w-3xl mx-auto text-lg text-gray-600">
            Discover intelligent tools designed to provide confidence,
            awareness and protection in every journey.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={index}
                className="group rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-3 hover:border-pink-300 hover:shadow-2xl"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500 to-purple-700 text-white transition duration-300 group-hover:scale-110">
                  <Icon size={30} />
                </div>

                <h3 className="mt-6 text-xl font-bold text-black">
                  {feature.title}
                </h3>

                <p className="mt-4 leading-7 text-gray-600">
                  {feature.description}
                </p>

                <button className="mt-6 flex items-center gap-2 font-semibold text-pink-600 transition hover:gap-3">
                  Learn More
                  <ArrowRight size={18} />
                </button>
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}