import React from "react";

const PrivacyPolicy = () => {
  return (
    <div className="p-6 md:p-10 w-[90%] mx-auto text-gray-800 ">
    <div className="bg-blue-50 border-l-4 border-[#01375b] shadow-md rounded-lg">
      <div className=" p-6 mb-8 text-justify">
        <h1 className="text-3xl font-bold mb-2">Privacy Policy</h1>
        <p className="text-sm text-gray-600">Effective Date: [Insert Date]</p>
      </div>

      {/* Information We Collect Section */}
      <section className=" p-6 mb-6 ">
        <h2 className="text-xl font-semibold mb-2">1. Information We Collect</h2>
        <p className="mb-2">
          <strong>1.1 Personal Information:</strong> We may collect personal
          information that you provide, including contact information such as
          name, email address, phone number, and property preferences.
        </p>
        <p className="mb-2">
          <strong>1.2 Location Data:</strong> With your consent, we may collect
          and use geolocation data to show properties near you. You can manage
          location settings in your device.
        </p>
        <p>
          <strong>1.3 Usage Data:</strong> We automatically collect usage data,
          including device and browser information.
        </p>
      </section>

      {/* How We Use Your Information Section */}
      <section className=" p-6 mb-6">
        <h2 className="text-xl font-semibold mb-2">2. How We Use Your Information</h2>
        <p>
          We use your data to provide, personalize, and improve the Service.
          This includes sending property alerts, marketing communications (if
          opted in), and understanding user interactions to enhance our
          platform.
        </p>
      </section>

      {/* Sharing Your Information Section */}
      <section className=" p-6 mb-6">
        <h2 className="text-xl font-semibold mb-2">3. Sharing Your Information</h2>
        <p>
          We do not sell your personal data. Information may be shared with
          service providers, legal authorities, or for security purposes.
        </p>
      </section>

      {/* Cookies and Tracking Section */}
      <section className=" p-6 mb-6">
        <h2 className="text-xl font-semibold mb-2">4. Cookies and Tracking</h2>
        <p>
          We use cookies to improve functionality and analyze usage. You can
          control cookie settings via your browser; however, some features may
          be limited.
        </p>
      </section>

      {/* Data Security Section */}
      <section className=" p-6 mb-6">
        <h2 className="text-xl font-semibold mb-2">5. Data Security</h2>
        <p>
          We implement standard security measures to protect your data. However,
          no method is entirely secure.
        </p>
      </section>

      {/* Your Data Rights Section */}
      <section className=" p-6 mb-6">
        <h2 className="text-xl font-semibold mb-2">6. Your Data Rights</h2>
        <p>
          You may have rights to access, correct, delete, or opt out of certain
          data collection practices. Contact us to exercise your rights.
        </p>
      </section>

      {/* Third-Party Links Section */}
      <section className=" p-6 mb-6">
        <h2 className="text-xl font-semibold mb-2">7. Third-Party Links</h2>
        <p>
          Our Service may link to external sites not covered by this Privacy
          Policy. Review their privacy policies separately.
        </p>
      </section>

      {/* Changes to This Privacy Policy Section */}
      <section className=" p-6 mb-6">
        <h2 className="text-xl font-semibold mb-2">8. Changes to This Privacy Policy</h2>
        <p>
          We may update this policy periodically. Please review it regularly.
        </p>
      </section>

      {/* Contact Us Section */}
      <section className=" p-6">
        <h2 className="text-xl font-semibold mb-2">9. Contact Us</h2>
        <p>
          For questions, please contact us at{" "}
          <a href="mailto:yourcontact@domain.com" className="text-blue-600">
            yourcontact@domain.com
          </a>.
        </p>
      </section>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
