import React from "react";

const TermCondition = () => {
  return (
    <div className="p-6 md:p-10 w-[90%] mx-auto text-gray-800">
      <div className="bg-blue-50 border-l-4 border-[#01375b] shadow-md rounded-lg">
        <div className=" p-6 mb-8">
          <h1 className="text-3xl font-bold mb-2">Terms and Conditions</h1>
          <p className="text-sm text-gray-600">Effective Date: [Insert Date]</p>
        </div>

        {/* User Obligations Section */}
        <section className=" p-6 mb-6">
          <h2 className="text-xl font-semibold mb-2">1. User Obligations</h2>
          <p>
            By using our service, you agree to comply with all applicable laws
            and refrain from misusing the platform. You are responsible for the
            information you provide, and you agree not to post any false or
            misleading details.
          </p>
        </section>

        {/* Property Listings Section */}
        <section className=" p-6 mb-6">
          <h2 className="text-xl font-semibold mb-2">2. Property Listings</h2>
          <p>
            We provide a platform for real estate listings and do not act as a
            real estate broker or agent. Property details are provided by
            sellers, agents, or third parties, and we are not responsible for
            the accuracy of this information.
          </p>
        </section>

        {/* Payment and Fees Section */}
        <section className=" p-6 mb-6">
          <h2 className="text-xl font-semibold mb-2">3. Payment and Fees</h2>
          <p>
            Certain features may require payment. Fees and payment terms will be
            displayed at the time of purchase. You agree to provide accurate
            billing information and authorize us to charge the provided payment
            method.
          </p>
        </section>

        {/* Limitation of Liability Section */}
        <section className=" p-6 mb-6">
          <h2 className="text-xl font-semibold mb-2">
            4. Limitation of Liability
          </h2>
          <p>
            Our platform is provided "as is" without any warranties. We are not
            liable for any direct or indirect damages arising from your use of
            the service or your interactions with third parties on the platform.
          </p>
        </section>

        {/* User Account and Termination Section */}
        <section className=" p-6 mb-6">
          <h2 className="text-xl font-semibold mb-2">
            5. User Account and Termination
          </h2>
          <p>
            We reserve the right to suspend or terminate accounts that violate
            our terms. You may also delete your account at any time. Termination
            may result in the loss of data associated with your account.
          </p>
        </section>

        {/* Intellectual Property Section */}
        <section className=" p-6 mb-6">
          <h2 className="text-xl font-semibold mb-2">
            6. Intellectual Property
          </h2>
          <p>
            All content on this platform, including images, text, and design, is
            our intellectual property or licensed to us. You may not copy,
            modify, or distribute any content without permission.
          </p>
        </section>

        {/* Third-Party Links Section */}
        <section className=" p-6 mb-6">
          <h2 className="text-xl font-semibold mb-2">7. Third-Party Links</h2>
          <p>
            Our website may contain links to external sites. We are not
            responsible for the content or policies of these sites and encourage
            you to review their terms and conditions separately.
          </p>
        </section>

        {/* Changes to Terms Section */}
        <section className=" p-6 mb-6">
          <h2 className="text-xl font-semibold mb-2">8. Changes to Terms</h2>
          <p>
            We may update these terms periodically. Your continued use of the
            platform constitutes acceptance of the updated terms.
          </p>
        </section>

        {/* Contact Information Section */}
        <section className=" p-6">
          <h2 className="text-xl font-semibold mb-2">9. Contact Us</h2>
          <p>
            For any questions regarding these Terms and Conditions, please
            contact us at{" "}
            <a href="mailto:yourcontact@domain.com" className="text-blue-600">
              yourcontact@domain.com
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
};

export default TermCondition;
