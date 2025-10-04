import React from "react";

const Disclaimer = () => {
  return (
    <div className="p-6 md:p-10 max-w-[90%] mx-auto text-gray-800">
    <div className="bg-blue-50 border-l-4 border-[#01375b] shadow-md rounded-lg">
      <div className=" p-6 mb-8">
        <h1 className="text-3xl font-bold mb-2">Disclaimer</h1>
        <p className="text-sm text-gray-600">Effective Date: [Insert Date]</p>
      </div>

      {/* No Legal Advice Section */}
      <section className=" p-6 mb-6">
        <h2 className="text-xl font-semibold mb-2">1. No Legal Advice</h2>
        <p>
          The information provided on this platform is for general informational purposes only and does not constitute legal advice. You should consult a licensed attorney for any legal concerns regarding real estate transactions.
        </p>
      </section>

      {/* No Guarantees on Property Information Section */}
      <section className=" p-6 mb-6">
        <h2 className="text-xl font-semibold mb-2">2. No Guarantees on Property Information</h2>
        <p>
          We strive to ensure that all property details are accurate, but we do not guarantee the accuracy, completeness, or reliability of the information. Verify all property information independently before making any decisions.
        </p>
      </section>

      {/* Third-Party Links Section */}
      <section className=" p-6 mb-6">
        <h2 className="text-xl font-semibold mb-2">3. Third-Party Links</h2>
        <p>
          Our website may contain links to third-party sites. These sites are not under our control, and we are not responsible for the content or practices of these sites. Use these links at your own risk.
        </p>
      </section>

      {/* Limitation of Liability Section */}
      <section className=" p-6 mb-6">
        <h2 className="text-xl font-semibold mb-2">4. Limitation of Liability</h2>
        <p>
          We are not liable for any damages arising from your use of this platform or your reliance on any information provided. Use the platform and its content at your own risk.
        </p>
      </section>

      {/* Contact Information Section */}
      <section className=" p-6">
        <h2 className="text-xl font-semibold mb-2">5. Contact Us</h2>
        <p>
          For questions regarding this disclaimer, please contact us at{" "}
          <a href="mailto:yourcontact@domain.com" className="text-blue-600">
            yourcontact@domain.com
          </a>.
        </p>
      </section>
      </div>
    </div>
  );
};

export default Disclaimer;
