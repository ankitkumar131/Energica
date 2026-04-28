import React from 'react';

const DisclaimerPage = () => {
  return (
    <div className="bg-white text-gray-800 min-h-screen pt-32 pb-20 px-6 md:px-12 font-sans">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-black text-[#C80000] uppercase tracking-tighter mb-6">
          Disclaimer
        </h1>

        <div className="space-y-10 text-lg leading-relaxed">
          
          <section>
            <p>
              The information provided on Energica Sustain Foundation (“we,” “our,” or “us”) website is intended for general informational, educational, and awareness purposes only. While we strive to ensure that the information is accurate, current, and reliable, we make no representations or warranties of any kind, express or implied, regarding the completeness, accuracy, adequacy, validity, or reliability of any information on the website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#C80000] mb-4">No Professional Advice</h2>
            <p>
              All content, including but not limited to sustainability guidance, renewable energy insights, training materials, and advisory content, is provided for general informational purposes only and does not constitute legal, financial, technical, engineering, or professional advice. Users are strongly advised to consult with qualified professionals before making any decisions or taking any actions based on the information available on this website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#C80000] mb-4">Limitation of Liability</h2>
            <p>
              Under no circumstances shall Energica Sustain Foundation, its trustees, members, affiliates, partners, employees, or representatives be held liable for any direct, indirect, incidental, consequential, or special damages arising out of or in connection with the use of or reliance on the website or its content, including errors, omissions, or inaccuracies.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#C80000] mb-4">External Links Disclaimer</h2>
            <p>
              The website may contain links to third-party websites or content. Such links are provided for convenience only. We do not control, endorse, or assume responsibility for the accuracy, reliability, or practices of third-party websites. Accessing such links is at the user’s own risk.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#C80000] mb-4">No Guarantees</h2>
            <p>
              Energica Sustain Foundation does not guarantee specific outcomes, results, or performance improvements from the use of any information, tools, or services provided through the website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#C80000] mb-4">Intellectual Property</h2>
            <p>
              All content, unless otherwise stated, is the intellectual property of Energica Sustain Foundation. Unauthorized use, reproduction, or distribution of the content is strictly prohibited without prior written consent.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#C80000] mb-4">Indemnification</h2>
            <p>
              By using this website, you agree to indemnify and hold harmless Energica Sustain Foundation and its affiliates from and against any claims, liabilities, damages, losses, or expenses arising out of your use of the website or violation of this Disclaimer.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#C80000] mb-4">Consent, Updates and Modifications</h2>
            <p>
              By accessing and using this website, you acknowledge that you have read, understood, and agreed to this Disclaimer in full. We reserve the right to update, amend, or modify this Disclaimer at any time without prior notice. Continued use of the website after changes constitutes acceptance of the updated Disclaimer.
            </p>
          </section>

          <section className="bg-gray-50 p-8 rounded-2xl border border-gray-100 mt-12">
            <h2 className="text-2xl font-bold text-[#C80000] mb-4">Contact Information</h2>
            <p className="font-bold">Energica Sustain Foundation</p>
            <p>Email: <a href="mailto:connect@solarbni.com" className="text-[#C80000] hover:underline">connect@solarbni.com</a></p>
            <p>Website: <a href="https://energicasustainfoundation.com/" className="text-[#C80000] hover:underline">https://energicasustainfoundation.com/</a></p>
          </section>

        </div>
      </div>
    </div>
  );
};

export default DisclaimerPage;