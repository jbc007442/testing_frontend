import React from "react";

const AboutUs = () => {
  return (
    <section>
      <div className="bg-gray-50 py-16">
        <div className="w-[90%] mx-auto flex flex-col-reverse lg:flex-row items-center justify-between gap-4">
          {/* Left Section - Text */}
          <div className="lg:w-1/2 px-6 lg:px-0">
            <h1 className="text-2xl lg:text-5xl font-bold mb-6 text-center">
              We find your <br />
              <span className="text-[#01375b]">Dream Home</span>
            </h1>
            <p className="text-gray-600 text-lg mb-6">
              This is where you can find the perfect options. We provide a
              complete service for the sale, purchase or rental of real estate.
              Our platform is a link between you and seller.
            </p>
            {/* Stats */}
            <div className="flex gap-6 mt-6 justify-evenly">
              <div className="lg:text-3xl text-lg font-bold">
                400<span className="text-[#01375b]">+</span>
                <p className="text-base text-gray-600 mt-2">Happy Customers</p>
              </div>
              <div className="lg:text-3xl text-lg font-bold">
                200K<span className="text-[#01375b]">+</span>
                <p className="text-base text-gray-600 mt-2">Property Ready</p>
              </div>
              <div className="lg:text-3xl text-lg font-bold">
                12<span className="text-[#01375b]">+</span>
                <p className="text-base text-gray-600 mt-2">
                  Years of Experience
                </p>
              </div>
            </div>
          </div>

          {/* Right Section - Image */}
          <div className="lg:w-1/2 mt-8 lg:mt-0">
            <div className="relative px-8">
              <img
                src="https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Property"
                className="rounded-t-full shadow-lg mx-auto"
              />
              <div className="absolute top-2/3 left-1/4 text-gray-600 text-xs transform -rotate-45">
                Best properties in London
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white py-16">
        <div className="container w-[90%] mx-auto px-6">
          <div className="flex flex-col  lg:flex-row gap-8">
            {/* Left - Image */}
            <div className="lg:w-1/2">
              <div className="">
                <img
                  src="https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Best Deals"
                  className="rounded-lg shadow-lg"
                />
              </div>
            </div>

            {/* Right - Text */}
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-bold mb-8">Why choose us?</h2>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <span className="p-2 ">
                    <svg
                      className="w-6 h-6 text-[#01375b]"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 001 1h2a1 1 0 100-2h-1V6z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold">Cost Benefit</h3>
                    <p className="text-gray-600">
                      We offer you the best property at the lowest possible
                      price with various types of discounts for further savings.
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <span className=" p-2 ">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      stroke="none"
                      className="w-6 h-6 text-[#01375b]"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 2L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-3z"
                      />
                    </svg>
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold">
                      Property Insurance
                    </h3>
                    <p className="text-gray-600">
                      We provide comprehensive property insurance for all of our
                      customers to protect their investments in case of
                      unexpected damage.
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <span className=" p-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      stroke="none"
                      className="w-6 h-6 text-[#01375b]"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13 2L3 14h8l-1 8L21 10h-8l1-8z"
                      />
                    </svg>
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold">Quick Process</h3>
                    <p className="text-gray-600">
                      We strive to make the process of finding a property as
                      streamlined and efficient as possible, ensuring a quick
                      and hassle-free transaction.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;