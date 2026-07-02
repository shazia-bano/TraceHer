export default function Team() {
  const team = [
    {
      name: "Shazia Bano",
      role: "Team Lead",
      description:
        "Leading the TraceHer project, coordinating development, planning features, and contributing to frontend, backend, and database design.",
      linkedin: "https://www.linkedin.com/in/shazia-bano-896030322/",
      email: "shaziaofficial.00@gmail.com",
    },
    {
      name: "Sony Gupta",
      role: "Frontend Developer",
      description:
        "Designing and developing a responsive, modern and user-friendly interface for the website and mobile application.",
      linkedin: "https://www.linkedin.com/in/sony-gupta-4992aa383",
      email: "guptasony2111@gmail.com",
    },
    {
      name: "Mansi Gaur",
      role: "Backend Developer",
      description:
        "Developing secure APIs, managing the database, authentication and backend services powering TraceHer.",
      linkedin: "https://www.linkedin.com/in/mansi-gaur-642080332",
      email: "mansigaur041@gmail.com",
    },
  ];

  return (
    <section id="team" className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">
          <h2 className="text-4xl font-bold text-black">
            Meet Our Team
          </h2>

          <p className="mt-5 max-w-3xl mx-auto text-lg text-gray-600">
            The passionate team behind TraceHer, working to build a safer and
            smarter future through technology.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">

          {team.map((member, index) => (
            <div
              key={index}
              className="rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              {/* Avatar */}
              <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-pink-100 text-4xl font-bold text-pink-600">
                {member.name.charAt(0)}
              </div>

              {/* Name */}
              <h3 className="mt-6 text-2xl font-bold text-black">
                {member.name}
              </h3>

              {/* Role */}
              <p className="mt-2 font-semibold text-pink-600">
                {member.role}
              </p>

              {/* Description */}
              <p className="mt-5 leading-7 text-gray-600">
                {member.description}
              </p>

              {/* Buttons */}
              <div className="mt-6 flex justify-center gap-4">

                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-pink-600 px-5 py-2 text-pink-600 transition hover:bg-pink-600 hover:text-white"
                >
                  LinkedIn
                </a>

                <a
                  href={`mailto:${member.email}`}
                  className="rounded-full border border-gray-300 px-5 py-2 transition hover:bg-gray-100"
                >
                  Email
                </a>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}