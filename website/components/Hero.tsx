"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  MapPinned,
  Siren,
  Users,
  Download,
  ArrowRight,
} from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-pink-50 via-white to-purple-50">

      {/* Background Blur */}
      <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-pink-300/30 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-purple-300/30 blur-3xl"></div>

      <div className="relative mx-auto grid min-h-[90vh] max-w-7xl items-center gap-16 px-6 py-16 lg:grid-cols-2">

        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >


          <span className="inline-flex items-center gap-2 rounded-full bg-pink-100 px-5 py-2 text-sm font-semibold text-pink-700">

            <ShieldCheck className="h-5 w-5" />

            AI Powered Women's Safety Platform

          </span>

          <h1 className="mt-8 text-5xl font-extrabold leading-tight text-gray-900 lg:text-7xl">

            Smarter

            <span className="text-pink-600">
              {" "}Safety.
            </span>

            <br />

            Stronger

            <span className="text-purple-700">
              {" "}Confidence.
            </span>

          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-gray-600">

            TraceHer combines Artificial Intelligence, live location
            tracking, trusted guardian alerts, emergency SOS and
            proactive safety insights to help women stay protected
            anytime, anywhere.

          </p>

          {/* Buttons */}

          <div className="mt-10 flex flex-wrap gap-5">

            <button className="flex items-center gap-3 rounded-full bg-gradient-to-r from-pink-600 to-purple-700 px-8 py-4 font-semibold text-white shadow-xl transition duration-300 hover:scale-105">

              <Download size={20} />

              Download App

            </button>

            <button className="flex items-center gap-3 rounded-full border-2 border-pink-600 px-8 py-4 font-semibold text-pink-600 transition hover:bg-pink-50">

              Learn More

              <ArrowRight size={18} />

            </button>

          </div>

          {/* Premium Badges */}

          <div className="mt-12 flex flex-wrap gap-4">

            <div className="flex items-center gap-2 rounded-full border border-pink-200 bg-white px-5 py-3 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

              <ShieldCheck className="h-5 w-5 text-pink-600" />

              <span className="font-medium text-gray-700">
                AI Powered
              </span>

            </div>

            <div className="flex items-center gap-2 rounded-full border border-pink-200 bg-white px-5 py-3 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

              <MapPinned className="h-5 w-5 text-pink-600" />

              <span className="font-medium text-gray-700">
                Live Tracking
              </span>

            </div>

            <div className="flex items-center gap-2 rounded-full border border-pink-200 bg-white px-5 py-3 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

              <Siren className="h-5 w-5 text-pink-600" />

              <span className="font-medium text-gray-700">
                Emergency SOS
              </span>

            </div>

            <div className="flex items-center gap-2 rounded-full border border-pink-200 bg-white px-5 py-3 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

              <Users className="h-5 w-5 text-pink-600" />

              <span className="font-medium text-gray-700">
                Guardian Alerts
              </span>

            </div>

          </div>

        </motion.div>

        {/* RIGHT starts here */}

        <motion.div
          initial={{ opacity: 0, x: 70 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex justify-center"
        >
          <motion.div
            animate={{ y: [-10, 10, -10] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative"
          >

            {/* Phone */}
            <div className="h-[650px] w-[330px] rounded-[45px] border-8 border-gray-900 bg-white shadow-2xl overflow-hidden">

              {/* Header */}
              <div className="bg-gradient-to-r from-pink-600 to-purple-700 p-6 text-white">

                <h2 className="text-3xl font-bold">
                  TraceHer
                </h2>

                <p className="mt-2 text-sm opacity-90">
                  Where Safety Meets Intelligence
                </p>

                <div className="mt-4 flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-green-400 animate-pulse"></span>

                  <span className="text-sm font-medium">
                    Live Protection Active
                  </span>
                </div>

              </div>
              {/* Phone Content */}

              <div className="space-y-3 p-5">

                {/* Location */}
                <div className="rounded-2xl bg-pink-50 p-4">

                  <p className="text-sm text-gray-500">
                    Current Location
                  </p>

                  <div className="mt-2 flex items-center justify-between">

                    <div className="flex items-center gap-2">
                      <MapPinned className="h-5 w-5 text-pink-600" />

                      <h3 className="text-xl font-bold text-gray-900">
                        Hazratganj, Lucknow
                      </h3>
                    </div>

                    <span className="text-sm font-medium text-green-600">
                      ● Safe Area
                    </span>

                  </div>

                </div>

                {/* Risk */}
                <div className="rounded-2xl bg-green-50 p-4">

                  <p className="text-sm text-gray-500">
                    Risk Level
                  </p>

                  <h2 className="mt-2 text-3xl font-bold text-green-600">
                    LOW
                  </h2>

                  <div className="mt-3 h-2 w-full rounded-full bg-green-100">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: "96%" }}
                      transition={{ duration: 1.5 }}
                      className="h-2 rounded-full bg-green-500"
                    />
                  </div>

                  <p className="mt-2 text-sm font-medium text-green-600">
                    Safety Score: 96%
                  </p>

                </div>

                {/* Guardian */}
                <div className="rounded-2xl bg-purple-50 p-4">

                  <p className="text-sm text-gray-500">
                    Guardian Status
                  </p>

                  <h3 className="mt-2 text-xl font-semibold text-purple-700">
                    Connected ✓
                  </h3>

                </div>

                {/* Buttons */}
                <button className="w-full rounded-2xl bg-red-600 py-4 text-lg font-bold text-white transition hover:bg-red-700">
                  Emergency SOS
                </button>

              </div>
            </div>

              {/* Floating Card 1 */}
              <motion.div
                animate={{ y: [-8, 8, -8] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                }}
                className="absolute -left-24 top-16 rounded-2xl bg-white p-5 shadow-xl"
              >

                <p className="text-sm text-gray-500">
                  Safety Score
                </p>

                <h3 className="mt-1 text-3xl font-bold text-green-600">
                  98%
                </h3>

              </motion.div>

              {/* Floating Card 2 */}
              <motion.div
                animate={{ y: [8, -8, 8] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                }}
                className="absolute -right-20 bottom-24 rounded-2xl bg-white p-5 shadow-xl"
              >

                <p className="text-sm text-gray-500">
                  Guardians
                </p>

                <h3 className="mt-1 text-2xl font-bold text-pink-600">
                  3 Active
                </h3>

              </motion.div>

          </motion.div>

        </motion.div>

      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{
          duration: 1.8,
          repeat: Infinity,
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >

        <div className="h-12 w-7 rounded-full border-2 border-pink-500 flex justify-center">

          <div className="mt-2 h-3 w-3 rounded-full bg-pink-500"></div>

        </div>

      </motion.div>

    </section>
  );
}