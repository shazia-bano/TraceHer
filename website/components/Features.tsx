"use client";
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
import { motion } from "framer-motion";
import { useState } from "react";

export default function Features() {

  const [selectedFeature, setSelectedFeature] = useState<number | null>(null);

  const features = [
    {
      title: "Emergency SOS",
      description:
        "Instantly alert trusted contacts and emergency services with one tap.",
      details:
        "With a single tap, TraceHer immediately shares your live location, emergency status, and alert message with your trusted guardians. This ensures faster assistance during critical situations.",
      icon: Siren,
    },
    {
      title: "AI Safety Score",
      description:
        "Estimate the safety level of an area using AI-powered analysis.",
      details:
        "Our AI analyzes crime records, crowd density, lighting conditions, and community reports to calculate a real-time safety score for your surroundings.",
      icon: ShieldCheck,
    },

    {
      title: "Safe Route",
      description:
        "Choose the safest route instead of only the shortest route.",
      details:
        "Instead of suggesting only the shortest path, TraceHer recommends routes that avoid unsafe areas and prioritize your safety throughout the journey.",
      icon: Map,
    },
    {
      title: "Journey Tracking",
      description:
        "Share your live journey and notify guardians automatically.",
      details:
        "Your trusted guardians can monitor your live location in real time and receive notifications if you stop unexpectedly or deviate from your route.",
      icon: MapPin,
    },
    {
      title: "Guardian Alerts",
      description:
        "Keep trusted contacts updated during every journey.",
      details:
        "Automatically informs your emergency contacts about your journey status, ensuring someone always knows where you are.",
      icon: Users,
    },
    {
      title: "AI Safety Assistant",
      description:
        "Get emergency guidance, travel advice and safety recommendations.",
      details:
        "An intelligent virtual assistant that provides instant safety guidance, emergency advice, nearby help suggestions, and answers safety-related questions.",
      icon: Bot,
    },
    {
      title: "Community Reports",
      description:
        "View verified safety reports shared by the community.",
      details:
        "Access verified reports submitted by other users about unsafe locations, suspicious activities, road conditions, and public safety incidents.",
      icon: Megaphone,
    },
    {
      title: "Nearby Help",
      description:
        "Locate nearby police stations, hospitals and emergency services.",
      details:
        "Quickly locate nearby police stations, hospitals, pharmacies, emergency shelters, and other essential services with real-time directions.",
      icon: Hospital,
    },
  ];

  return (
    <section
      id="features"
      className="relative overflow-hidden bg-gradient-to-b from-white via-pink-50 to-purple-50 py-24"
    >
      <div className="absolute -left-40 top-20 h-80 w-80 rounded-full bg-pink-300/20 blur-3xl"></div>

      <div className="absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-purple-300/20 blur-3xl"></div>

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
        <div className="relative mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}

                className="group rounded-3xl border border-white/40 bg-white/80 backdrop-blur-xl p-8 shadow-lg transition-all duration-500 hover:-translate-y-4 hover:shadow-pink-200/60 hover:shadow-2xl"
              >


                <div
                  className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500 to-purple-700 text-white shadow-lg transition-all duration-500 group-hover:rotate-6 group-hover:scale-110"

                >
                  <Icon size={30} />
                </div>

                <h3 className="mt-6 text-xl font-bold text-black">
                  {feature.title}
                </h3>

                <p className="mt-4 leading-7 text-gray-600">
                  {feature.description}
                </p>

                <button
                  onClick={() => setSelectedFeature(index)}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-pink-50 px-4 py-2 font-semibold text-pink-600 transition-all duration-300 hover:bg-pink-600 hover:text-white hover:gap-3"
                >

                  Learn More
                  <ArrowRight size={18} />
                </button>
              </motion.div>
            );
          })}

        </div>

      </div>
      {selectedFeature !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
          onClick={() => setSelectedFeature(null)}
        >
          <div
            className="w-[90%] max-w-md rounded-3xl bg-white p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {(() => {
              const feature = features[selectedFeature];
              const Icon = feature.icon;

              return (
                <>
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500 to-purple-700 text-white">
                    <Icon size={30} />
                  </div>

                  <h2 className="mt-6 text-3xl font-bold text-gray-900">
                    {feature.title}
                  </h2>

                  <p className="mt-4 leading-7 text-gray-600">
                    {feature.description}
                  </p>

                  <div className="mt-6 rounded-2xl bg-pink-50 p-4">
                    <h3 className="font-semibold text-pink-700">
                       About this Feature
                    </h3>

                    <p className="mt-2 text-gray-600">
                      {feature.details}
                    </p>
                  </div>

                  <button
                    onClick={() => setSelectedFeature(null)}
                    className="mt-8 w-full rounded-full bg-gradient-to-r from-pink-600 to-purple-700 py-3 font-semibold text-white transition hover:scale-105"
                  >
                    Close
                  </button>
                </>
              );
            })()}
          </div>
        </div>
      )}
    </section>
  );
}