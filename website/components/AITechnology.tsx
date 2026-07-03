"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  Route,
  Bot,
  Lightbulb,
  Sparkles,
} from "lucide-react";

export default function AITechnology() {
  const features = [
    {
      title: "AI Safety Risk Score",
      description:
        "Our AI analyzes crime trends, crowd density, lighting conditions, time of day, and community reports to calculate a real-time safety score for your location.",
      icon: ShieldCheck,
    },
    {
      title: "Smart Route Recommendation",
      description:
        "Instead of choosing only the shortest route, TraceHer intelligently compares multiple paths and recommends the safest one.",
      icon: Route,
    },
    {
      title: "AI Safety Assistant",
      description:
        "Receive instant emergency guidance, travel advice, nearby help suggestions, and personalized safety recommendations anytime.",
      icon: Bot,
    },
    {
      title: "Personalized Safety Tips",
      description:
        "Daily AI-powered safety tips are tailored according to your travel habits, preferences, and awareness needs.",
      icon: Lightbulb,
    },
  ];

  return (
    <section className="bg-gradient-to-r from-pink-50 via-white to-purple-50 py-24">
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}
        <div className="text-center">

          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-pink-100 px-5 py-2 text-sm font-semibold text-pink-700">
            <Sparkles size={16} />
            AI Powered Protection
          </div>

          <h2 className="text-4xl font-bold text-black">
            Powered by Artificial Intelligence
          </h2>
          
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            TraceHer combines Artificial Intelligence with real-time safety
            intelligence to predict risks, recommend safer decisions, and
            provide instant assistance whenever you need it.
          </p>

        </div>

        {/* Cards */}
        <div className="mt-16 grid gap-8 md:grid-cols-2">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                viewport={{ once: true }}
                className="group rounded-3xl border border-pink-100 bg-white p-8 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:border-pink-300 hover:shadow-2xl"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500 to-purple-700 text-white transition group-hover:scale-110">
                  <Icon size={30} />
                </div>

                <span className="rounded-full bg-pink-100 px-3 py-1 text-xs font-semibold text-pink-700">
                  AI Powered
                </span>

                <h3 className="mt-5 text-2xl font-bold text-gray-900">
                  {feature.title}
                </h3>

                <p className="mt-4 leading-7 text-gray-600">
                  {feature.description}
                </p>

              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}