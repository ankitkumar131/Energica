import React from 'react';

const PrivacyPage = () => {
  return (
    <div className="bg-white text-gray-800 min-h-screen pt-32 pb-20 px-6 md:px-12 font-sans">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-black text-[#C80000] uppercase tracking-tighter mb-6">
          Privacy Policy
        </h1>

        <div className="space-y-10 text-lg leading-relaxed">
          <p>
            At Energica Sustain Foundation, we take your privacy seriously. This Privacy Policy outlines the types of personal information that is received and collected by our website (<a href="https://energicasustainfoundation.com/" className="text-[#C80000] underline">https://energicasustainfoundation.com/</a>) and how it is used.
          </p>

          <section>
            <h2 className="text-2xl font-bold text-[#C80000] mb-4">1. Information We Collect</h2>
            <p>We may collect the following types of information when you use our website:</p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li><strong>Personal Identification Information:</strong> Name, email address, phone number, and any other details you voluntarily provide when filling out forms (like our Contact or Consultation forms).</li>
              <li><strong>Non-Personal Information:</strong> Browser type, IP address, device information, and browsing patterns collected through cookies and analytics tools to improve user experience.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#C80000] mb-4">2. How We Use Your Information</h2>
            <p>The information we collect is used in the following ways:</p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>To respond to your inquiries, consultation requests, and customer service needs.</li>
              <li>To improve our website functionality, design, and user experience based on feedback and usage data.</li>
              <li>To send periodic emails regarding updates, services, or related Foundation initiatives (you can opt-out at any time).</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#C80000] mb-4">3. Data Security & Protection</h2>
            <p>
              We implement appropriate technical and organizational security measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction. However, please note that no method of transmission over the internet or electronic storage is 100% secure.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#C80000] mb-4">4. Third-Party Disclosure</h2>
            <p>
              We do not sell, trade, or otherwise transfer to outside parties your Personally Identifiable Information unless we provide users with advance notice. This does not include website hosting partners and other parties who assist us in operating our website, conducting our business, or serving our users, so long as those parties agree to keep this information confidential.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#C80000] mb-4">5. Cookies</h2>
            <p>
              Our website may use "cookies" to enhance user experience. You can choose to set your web browser to refuse cookies or to alert you when cookies are being sent. If you do so, note that some parts of the site may not function properly.
            </p>
          </section>

          <section className="bg-gray-50 p-8 rounded-2xl border border-gray-100 mt-12">
            <h2 className="text-2xl font-bold text-[#C80000] mb-4">6. Contact Information</h2>
            <p>If you have any questions regarding this Privacy Policy, you may contact us using the information below:</p>
            <p className="font-bold mt-4">Energica Sustain Foundation</p>
            <p>Email: <a href="mailto:connect@solarbni.com" className="text-[#C80000] hover:underline">connect@solarbni.com</a></p>
            <p>Website: <a href="https://energicasustainfoundation.com/" className="text-[#C80000] hover:underline">https://energicasustainfoundation.com/</a></p>
          </section>

        </div>
      </div>
    </div>
  );
};

export default PrivacyPage;