const features = [
  {
    title: "Insights",
    heading: "Analytics",
    description: "Track user behavior",
  },
  {
    title: "Overview",
    heading: "Dashboard",
    description: "Centralized data view",
  },
  {
    title: "Efficiency",
    heading: "Automation",
    description: "Streamline workflows",
  },
  {
    title: "Teamwork",
    heading: "Collaboration",
    description: "Work together seamlessly",
  },
  {
    title: "Connectivity",
    heading: "Integration",
    description: "Connect favorite tools",
  },
  {
    title: "Protection",
    heading: "Security",
    description: "Enterprise-grade protection",
  },
];

export default function Features() {
  return (
    <section className="w-full bg-[#09090b] px-6 py-24">
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mb-12">
          <p className="mb-3 text-sm uppercase tracking-[0.25em] text-cyan-400">
            What I Do
          </p>

          <h2 className="text-4xl font-semibold text-white md:text-5xl">
            Building digital experiences
          </h2>

          <p className="mt-4 max-w-2xl text-zinc-400">
            I build modern, responsive and user-focused web applications
            using modern frontend technologies.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">

          {/* Insights */}
          <div className="group relative min-h-[270px] overflow-hidden rounded-[26px] border border-purple-500/30 bg-[#05000d] p-9">
            <p className="text-lg text-white">Insights</p>

            <div className="absolute bottom-9 left-9">
              <h3 className="font-serif text-2xl text-white">
                Analytics
              </h3>

              <p className="mt-1 text-zinc-400">
                Track user behavior
              </p>
            </div>
          </div>

          {/* Overview */}
          <div className="group relative min-h-[270px] overflow-hidden rounded-[26px] border border-purple-500/30 bg-[#05000d] p-9">
            <p className="text-lg text-white">Overview</p>

            <div className="absolute bottom-9 left-9">
              <h3 className="font-serif text-2xl text-white">
                Dashboard
              </h3>

              <p className="mt-1 text-zinc-400">
                Centralized data view
              </p>
            </div>
          </div>

          {/* Teamwork */}
          <div className="group relative min-h-[550px] overflow-hidden rounded-[26px] border border-purple-500/30 bg-[#05000d] p-9 md:col-span-2 md:row-span-2">
            <p className="text-lg text-white">Teamwork</p>

            <div className="absolute bottom-9 left-9">
              <h3 className="font-serif text-2xl text-white">
                Collaboration
              </h3>

              <p className="mt-1 text-zinc-400">
                Work together seamlessly
              </p>
            </div>
          </div>

          {/* Efficiency */}
          <div className="group relative min-h-[280px] overflow-hidden rounded-[26px] border border-purple-500/30 bg-[#05000d] p-9 md:col-span-2 md:row-span-2">
            <p className="text-lg text-white">Efficiency</p>

            <div className="absolute bottom-9 left-9">
              <h3 className="font-serif text-2xl text-white">
                Automation
              </h3>

              <p className="mt-1 text-zinc-400">
                Streamline workflows
              </p>
            </div>
          </div>

          {/* Connectivity */}
          <div className="group relative min-h-[270px] overflow-hidden rounded-[26px] border border-purple-500/30 bg-[#05000d] p-9">
            <p className="text-lg text-white">Connectivity</p>

            <div className="absolute bottom-9 left-9">
              <h3 className="font-serif text-2xl text-white">
                Integration
              </h3>

              <p className="mt-1 text-zinc-400">
                Connect favorite tools
              </p>
            </div>
          </div>

          {/* Protection */}
          <div className="group relative min-h-[270px] overflow-hidden rounded-[26px] border border-purple-500/30 bg-[#05000d] p-9">
            <p className="text-lg text-white">Protection</p>

            <div className="absolute bottom-9 left-9">
              <h3 className="font-serif text-2xl text-white">
                Security
              </h3>

              <p className="mt-1 text-zinc-400">
                Enterprise-grade protection
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}