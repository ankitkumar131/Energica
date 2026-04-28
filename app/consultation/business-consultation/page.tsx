const pillars = [
  {
    title: "Business Consulting and Strategy",
    details:
      "Operational audits, growth roadmaps, and strategic planning to improve project delivery and profitability.",
  },
  {
    title: "Training and Workforce Development",
    details:
      "Structured programs for technical capability building, regulatory compliance readiness, and professional growth.",
  },
  {
    title: "Technology Integration Support",
    details:
      "Guidance on selecting and using the right technology stack for monitoring, operations, and decision-making.",
  },
];

export default function BusinessConsultationPage() {
  return (
    <main className="min-h-screen bg-white pt-28 pb-16 px-4 sm:px-6 lg:px-12">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#C80000]">
          Consultation Menu / B2B
        </p>
        <h1 className="mt-3 text-4xl sm:text-5xl font-black tracking-tight text-[#C80000]">
          Business consultation for system integrators
        </h1>
        <p className="mt-6 text-base sm:text-lg leading-relaxed text-gray-700">
          ESF is a specialist B2B advisory organization focused on empowering
          system integrators, their employees, and contractors to build stronger
          and smarter operations.
        </p>

        <section className="mt-10 grid gap-5 md:grid-cols-3">
          {pillars.map((pillar) => (
            <article
              key={pillar.title}
              className="rounded-2xl border border-gray-200 bg-gray-50 p-6"
            >
              <h2 className="text-lg font-bold text-gray-900">{pillar.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-700">
                {pillar.details}
              </p>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
