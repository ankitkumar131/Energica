import Link from "next/link";

const consultationAreas = [
  {
    title: "Business consultation for system integrators (B2B)",
    href: "/consultation/business-consultation",
    summary:
      "Advisory for system integrators, employees, and contractors covering strategy, workforce development, and technology integration.",
  },
  {
    title: "Solar schemes consultation domestic / residential (B2C)",
    href: "/consultation/domestic-residential-solar",
    summary:
      "Free end-to-end support for homeowners to select schemes, complete applications, coordinate verified vendors, and track subsidy disbursal.",
  },
  {
    title: "Commercial and industrial solar consultation (B2B)",
    href: "/consultation/commercial-industrial-solar",
    summary:
      "Consultation for factories, MSMEs, and commercial buildings focused on incentives, project design, financing, compliance, and returns.",
  },
];

export default function ConsultationPage() {
  return (
    <main className="min-h-screen bg-white pt-28 pb-16 px-4 sm:px-6 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#C80000]">
          Consultation Services
        </p>
        <h1 className="mt-3 text-4xl sm:text-5xl font-black tracking-tight text-[#C80000]">
          Choose Your Consultation Track
        </h1>
        <p className="mt-6 max-w-3xl text-base sm:text-lg leading-relaxed text-gray-700">
          The Energica Sustain Foundation (ESF), often in partnership with
          Solarismypassion, provides focused consultation services across
          business, residential, and commercial solar journeys.
        </p>

        <section className="mt-10 grid gap-5 md:grid-cols-3 items-stretch">
          {consultationAreas.map((area) => (
            <article
              key={area.href}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-lg h-full flex flex-col"
            >
              <h2 className="text-xl font-bold leading-snug text-gray-900">
                {area.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-gray-600 flex-1">
                {area.summary}
              </p>
              <Link
                href={area.href}
                className="mt-6 inline-flex items-center self-start rounded-full bg-[#C80000] px-5 py-2 text-sm font-semibold text-white transition hover:bg-red-900"
              >
                Explore Service
              </Link>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
