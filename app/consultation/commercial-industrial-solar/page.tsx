const incentives = [
  "Accelerated Depreciation: 40% in Year 1 and 20% in Year 2",
  "Capital subsidy up to 30% for eligible MSMEs",
  "GST Input Tax Credit and Net-Metering credits",
  "Support for ESG and sustainability compliance",
];

const serviceCoverage = [
  "Energy and site audits",
  "Financial modelling: CAPEX vs OPEX vs PPA",
  "Scheme and incentive advisory",
  "Vetted vendor selection",
  "Documentation and compliance support",
  "Post-installation monitoring",
];

const financingModels = [
  "CAPEX: full ownership with a typical payback period of 3 to 5 years",
  "OPEX / RESCO: zero upfront cost model",
  "PPA: pay for energy consumed under long-term contract",
];

export default function CommercialIndustrialSolarPage() {
  return (
    <main className="min-h-screen bg-white pt-28 pb-16 px-4 sm:px-6 lg:px-12">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#C80000]">
          Consultation Menu / B2B
        </p>
        <h1 className="mt-3 text-4xl sm:text-5xl font-black tracking-tight text-[#C80000]">
          Commercial and industrial solar consultation
        </h1>
        <p className="mt-6 text-base sm:text-lg leading-relaxed text-gray-700">
          ESF advises factories, warehouses, MSMEs, and commercial buildings on
          practical industrial solar pathways to improve returns and strengthen
          long-term operational efficiency.
        </p>

        <section className="mt-10 grid gap-5 md:grid-cols-2">
          <article className="rounded-2xl border border-gray-200 bg-gray-50 p-6">
            <h2 className="text-lg font-bold text-gray-900">Key Financial Incentives</h2>
            <ul className="mt-3 space-y-2 text-sm text-gray-700">
              {incentives.map((item) => (
                <li key={item}>- {item}</li>
              ))}
            </ul>
          </article>

          <article className="rounded-2xl border border-gray-200 bg-gray-50 p-6">
            <h2 className="text-lg font-bold text-gray-900">End-to-End Services</h2>
            <ul className="mt-3 space-y-2 text-sm text-gray-700">
              {serviceCoverage.map((item) => (
                <li key={item}>- {item}</li>
              ))}
            </ul>
          </article>
        </section>

        <section className="mt-6 rounded-2xl border border-gray-200 bg-white p-6">
          <h2 className="text-lg font-bold text-gray-900">Financing Guidance</h2>
          <ul className="mt-3 space-y-2 text-sm text-gray-700">
            {financingModels.map((item) => (
              <li key={item}>- {item}</li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
