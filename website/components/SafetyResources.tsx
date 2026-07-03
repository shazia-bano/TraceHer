"use client";

import { useState } from "react";
import { ChevronDown, ShieldCheck } from "lucide-react";

export default function SafetyResources() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const resources = [
    {
      title: "Women's Safety Tips",
      description: "Daily practical tips to stay safe in different situations.",
      details:
        "• Stay aware of your surroundings at all times.\n• Share your live location with trusted contacts while travelling.\n• Avoid isolated or poorly lit areas, especially at night.\n• Keep your phone charged and emergency numbers easily accessible.",
    },
    {
      title: "Cyber Safety",
      description: "Protect yourself from online scams, fraud and cyber harassment.",
      details:
        "• Never share OTPs, passwords, or banking details.\n• Enable two-factor authentication.\n• Block and report abusive or suspicious accounts.\n• Verify links before clicking on them.",
    },
    {
      title: "Legal Rights",
      description: "Know your rights and the legal protections available for women.",
      details:
        "• Women have the right to file an FIR at any police station.\n• Free legal aid is available in many cases.\n• Emergency helplines like 112 are available nationwide.\n• Keep important legal helpline numbers saved.",
    },
    {
      title: "Emergency Preparedness",
      description: "Be prepared with emergency contacts and safety checklists.",
      details:
        "• Save emergency contacts.\n• Keep ICE (In Case of Emergency) information on your phone.\n• Carry a power bank during long trips.\n• Inform trusted contacts before travelling alone.",
    },
    {
      title: "Safe Travel",
      description: "Travel confidently with route planning and awareness guidance.",
      details:
        "• Prefer well-lit and crowded routes.\n• Share your trip with family or friends.\n• Verify cab details before boarding.\n• Avoid using headphones at high volume while walking.",
    },
    {
      title: "Crime Awareness",
      description: "Stay informed through verified safety advisories and reports.",
      details:
        "• Stay updated with local safety alerts.\n• Report suspicious activities immediately.\n• Avoid spreading unverified information.\n• Follow official police advisories whenever available.",
    },
  ];
  return (
    <section id="resources" className="bg-gray-50 py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">
          <h2 className="text-4xl font-bold text-black">
            Safety Resources
          </h2>

          <p className="mt-5 text-lg text-gray-600 max-w-3xl mx-auto">
            Stay informed with trusted resources, practical safety guidance and awareness content.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {resources.map((item, index) => (
            <div
              key={index}
              className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-pink-300 hover:shadow-2xl"
            >
              <div className="flex items-center gap-4">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500 to-purple-700 text-white">
                  <ShieldCheck size={26} />
                </div>

                <h3 className="text-xl font-bold text-black">
                  {item.title}
                </h3>

              </div>

              <p className="mt-5 leading-7 text-gray-600">
                {item.description}
              </p>

              {openIndex === index && (
                <div className="mt-5 whitespace-pre-line rounded-2xl bg-pink-50 p-5 text-gray-700 leading-7">
                  {item.details}
                </div>
              )}

              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="mt-6 flex items-center gap-2 font-semibold text-pink-600 hover:text-pink-700"
              >
                {openIndex === index ? "Show Less" : "Learn More"}

                <ChevronDown
                  className={`transition ${openIndex === index ? "rotate-180" : ""
                    }`}
                />
              </button>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}