import React, { useState, useEffect } from "react";
import Hero from "../../component/hero/Hero";
import HomeProperty from "./HomeProperty";
import HomeYoutube from "./HomeYoutube";
import Testimonial from "../testimonial/Testimonial";
import {
  Crown,
  Star,
  UserPlus,
  Building2,
  TrendingUp,
  Award,
} from "lucide-react";

const counters = [
  { title: "Years Experience", target: 8, suffix: "+" },
  { title: "Happy Clients", target: 100, suffix: "+" },
  { title: "Properties Sold", target: 250, suffix: "+" },
  { title: "Awards Won", target: 20, suffix: "+" },
];

const Home = () => {
  const [counts, setCounts] = useState(counters.map(() => 0));

  useEffect(() => {
    const incrementCounters = () => {
      setCounts((prevCounts) =>
        prevCounts.map((count, i) =>
          count < counters[i].target ? count + 1 : count
        )
      );
    };
    const intervalId = setInterval(incrementCounters, 50);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <div>
      <Hero />
      <HomeProperty />
      {/* {client section} */}
      <section className="bg-gradient-to-br from-gray-50 via-white to-gray-50">
        <div className="flex flex-col lg:flex-row items-center justify-between w-[90%] mx-auto py-20 gap-12">
          {/* Left Content */}
          <div className="w-full lg:w-1/2 flex flex-col p-6 space-y-8">
            {/* Title Section with Decorative Elements */}
            <div className="relative">
              <div className="absolute -left-6 top-0 w-1 h-16 bg-gradient-to-b from-blue-600 to-blue-800"></div>
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-blue-600 mb-2">
                  <Building2 className="w-6 h-6" strokeWidth={1.5} />
                  <span className="text-sm font-semibold uppercase tracking-wider">
                    Premium Real Estate
                  </span>
                </div>
                <h1 className="text-3xl lg:text-4xl xl:text-5xl font-bold bg-gradient-to-r from-gray-900 via-blue-900 to-gray-800 bg-clip-text text-transparent leading-tight">
                  Your Trusted Real Estate Website
                </h1>
                <p className="text-gray-600 text-lg font-light">
                  Built by our trusted clients with exceptional standards
                </p>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6 w-full">
              {counters.map((counter, index) => (
                <div key={index} className="relative group">
                  {/* Background blur effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-blue-800/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>

                  {/* Content */}
                  <div className="relative bg-gradient-to-br from-blue-900 to-[#1a365d] rounded-2xl p-8 overflow-hidden shadow-lg transition-all duration-500 group-hover:shadow-2xl group-hover:translate-y-[-4px]">
                    {/* Decorative circle */}
                    <div className="absolute right-0 top-0 w-24 h-24 bg-white/5 rounded-full translate-x-8 -translate-y-8"></div>

                    {/* Stats content */}
                    <div className="flex flex-col items-start gap-2">
                      <p className="text-5xl lg:text-6xl font-bold text-white mb-2">
                        {counts[index]}
                        {counter.suffix}
                      </p>
                      <p className="text-lg text-blue-100 font-medium">
                        {counter.title}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image Section */}
          <div className="w-full lg:w-1/2 relative group">
            {/* Image container with effects */}
            <div className="relative rounded-3xl overflow-hidden">
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              {/* Main image */}
              <img
                src="https://images.pexels.com/photos/845457/pexels-photo-845457.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Luxury Real Estate"
                className="w-full h-[600px] object-cover rounded-3xl shadow-2xl transition-transform duration-700 group-hover:scale-105"
              />

              {/* Floating badges */}
              <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
                <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                <span className="text-gray-900 font-semibold">
                  Premium Properties
                </span>
              </div>

              <div className="absolute bottom-6 right-6 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
                <Award className="w-5 h-5 text-blue-600" />
                <span className="text-gray-900 font-semibold">
                  Award Winning
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* {client section} */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-blue-50">
        <div className="container mx-auto px-6">
          <div className="flex flex-col gap-16 text-center py-24 max-w-5xl mx-auto">
            {/* Header with luxury icon */}
            <div className="flex flex-col items-center gap-6">
              {/* Icons in elegant badges */}
              <div className="flex items-center gap-4">
                <div className="relative">
                  {/* Blur effect background */}
                  <div className="absolute inset-0 bg-blue-100 blur-xl opacity-50"></div>
                  {/* Badge */}
                  <div className="relative bg-gradient-to-b from-white to-gray-50 border border-gray-100 p-3 rounded-2xl shadow-lg">
                    <Crown
                      className="w-7 h-7 text-blue-600"
                      strokeWidth={1.5}
                    />
                  </div>
                </div>

                <div className="relative">
                  <div className="absolute inset-0 bg-amber-100 blur-xl opacity-50"></div>
                  <div className="relative bg-gradient-to-b from-white to-gray-50 border border-gray-100 p-2.5 rounded-2xl shadow-lg">
                    <Star
                      className="w-6 h-6 text-amber-500"
                      strokeWidth={1.5}
                    />
                  </div>
                </div>

                <div className="relative">
                  <div className="absolute inset-0 bg-blue-100 blur-xl opacity-50"></div>
                  <div className="relative bg-gradient-to-b from-white to-gray-50 border border-gray-100 p-3 rounded-2xl shadow-lg">
                    <Crown
                      className="w-7 h-7 text-blue-600"
                      strokeWidth={1.5}
                    />
                  </div>
                </div>
              </div>

              {/* Text with enhanced styling */}
              <h3 className="text-4xl md:text-5xl font-bold text-gray-900 text-center max-w-4xl leading-tight">
                Be a part of our growing real estate agents
              </h3>
            </div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-3 gap-8 text-left">
              <div className="flex gap-4 items-start">
                <div className="p-3 bg-blue-100 rounded-xl">
                  <Building2
                    className="w-6 h-6 text-blue-700"
                    strokeWidth={1.5}
                  />
                </div>
                <div>
                  <h4 className="font-semibold mb-2 text-gray-900">
                    Premium Properties
                  </h4>
                  <p className="text-gray-600 leading-relaxed">
                    Access to exclusive high-end real estate listings and luxury
                    properties
                  </p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="p-3 bg-blue-100 rounded-xl">
                  <TrendingUp
                    className="w-6 h-6 text-blue-700"
                    strokeWidth={1.5}
                  />
                </div>
                <div>
                  <h4 className="font-semibold mb-2 text-gray-900">
                    Growth Potential
                  </h4>
                  <p className="text-gray-600 leading-relaxed">
                    Unlimited earning potential with our competitive commission
                    structure
                  </p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="p-3 bg-blue-100 rounded-xl">
                  <Award className="w-6 h-6 text-blue-700" strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="font-semibold mb-2 text-gray-900">
                    Professional Support
                  </h4>
                  <p className="text-gray-600 leading-relaxed">
                    Comprehensive training and support from industry experts
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="relative">
              <button className="relative px-10 py-5 rounded-xl bg-[#01375b] text-white text-xl font-semibold hover:bg-[#011f37] transition-all duration-300 shadow-lg hover:shadow-2xl flex items-center gap-3 mx-auto group">
                <UserPlus
                  className="w-6 h-6 transition-transform duration-300 group-hover:scale-110"
                  strokeWidth={1.5}
                />
                <span>Apply For Agents</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* {HomeYoutube.jsx} */}
      <HomeYoutube />
      <Testimonial />
    </div>
  );
};

export default Home;
