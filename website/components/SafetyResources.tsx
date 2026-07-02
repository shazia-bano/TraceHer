export default function SafetyResources() {
  const resources = [
    {
      title: "Women's Safety Tips",
      description: "Daily practical tips to stay safe in different situations.",
    },
    {
      title: "Cyber Safety",
      description: "Protect yourself from online scams, fraud and cyber harassment.",
    },
    {
      title: "Legal Rights",
      description: "Know your rights and the legal protections available for women.",
    },
    {
      title: "Emergency Preparedness",
      description: "Be prepared with emergency contacts and safety checklists.",
    },
    {
      title: "Safe Travel",
      description: "Travel confidently with route planning and awareness guidance.",
    },
    {
      title: "Crime Awareness",
      description: "Stay informed through verified safety advisories and reports.",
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
              className="rounded-3xl bg-white border border-gray-200 p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <h3 className="text-2xl font-bold text-black">
                {item.title}
              </h3>

              <p className="mt-4 text-gray-600 leading-7">
                {item.description}
              </p>

              <button className="mt-6 text-pink-600 font-semibold hover:text-pink-700">
                Learn More →
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}