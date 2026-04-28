const schemesCovered = [
  "PM Surya Ghar Muft Bijli Yojana",
  "State government solar subsidies",
  "Net metering and billing benefits",
  "MNRE and DISCOM linked programmes",
];

const processSteps = [
  "Eligibility check",
  "Scheme selection",
  "Application support",
  "Vendor coordination with verified vendors",
  "Subsidy follow-up and status tracking",
];

export default function DomesticResidentialSolarPage() {
  return (
    <main className="min-h-screen bg-white pt-28 pb-16 px-4 sm:px-6 lg:px-12">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#C80000]">
          Consultation Menu / B2C
        </p>
        <h1 className="mt-3 text-4xl sm:text-5xl font-black tracking-tight text-[#C80000]">
          Solar schemes consultation domestic / residential
        </h1>
        <p className="mt-6 text-base sm:text-lg leading-relaxed text-gray-700">
          This is a free end-to-end consultation for Indian homeowners to apply
          under the right solar scheme and claim available benefits with neutral
          and independent guidance.
        </p>

        <section className="mt-10 grid gap-5 md:grid-cols-2">
          <article className="rounded-2xl border border-gray-200 bg-gray-50 p-6">
            <h2 className="text-lg font-bold text-gray-900">Key Benefits</h2>
            <p className="mt-3 text-sm leading-relaxed text-gray-700">
              Homeowners can claim up to Rs. 78,000 in direct subsidy and become
              eligible for up to 300 units of free electricity per month under
              applicable schemes.
            </p>
          </article>

          <article className="rounded-2xl border border-gray-200 bg-gray-50 p-6">
            <h2 className="text-lg font-bold text-gray-900">Schemes Covered</h2>
            <ul className="mt-3 space-y-2 text-sm text-gray-700">
              {schemesCovered.map((item) => (
                <li key={item}>- {item}</li>
              ))}
            </ul>
          </article>
        </section>

        <section className="mt-6 rounded-2xl border border-gray-200 bg-white p-6">
          <h2 className="text-lg font-bold text-gray-900">Consultation Process</h2>
          <ul className="mt-3 grid gap-2 text-sm text-gray-700 sm:grid-cols-2">
            {processSteps.map((step) => (
              <li key={step}>- {step}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-relaxed text-gray-700">
            ESF is not a salesperson. The consultation is 100% free and focused
            on unbiased recommendation.
          </p>
        </section>
      </div>
    </main>
  );
}
