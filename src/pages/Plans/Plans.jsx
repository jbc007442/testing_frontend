import React from 'react';
import { 
  Home, 
  Check, 
  Crown, 
  Building, 
  Building2, 
  Image, 
  Map, 
  Video, 
  Users, 
  MessageSquare, 
  Phone,
  Star,
  Trophy
} from 'lucide-react';

const Plans = () => {
  const plans = [
    {
      name: "Basic",
      price: "29",
      icon: <Building className="w-8 h-8" />,
      color: "bg-gradient-to-b from-gray-50 to-gray-100",
      borderColor: "border-gray-200",
      hoverColor: "hover:border-blue-300",
      iconColor: "text-gray-600",
      features: [
        "5 Property Listings",
        "Basic Analytics",
        "30 Days Listing",
        "Email Support",
        "Basic Property Photos"
      ]
    },
    {
      name: "Silver",
      price: "79",
      icon: <Building2 className="w-8 h-8" />,
      color: "bg-gradient-to-b from-gray-50 to-gray-100",
      borderColor: "border-gray-300",
      hoverColor: "hover:border-blue-400",
      iconColor: "text-gray-600",
      features: [
        "15 Property Listings",
        "Advanced Analytics",
        "60 Days Listing",
        "Priority Email Support",
        "HD Property Photos",
        "Virtual Tours"
      ]
    },
    {
      name: "Gold",
      price: "149",
      icon: <Crown className="w-8 h-8" />,
      color: "bg-gradient-to-b from-yellow-50 to-yellow-100",
      borderColor: "border-yellow-200",
      hoverColor: "hover:border-yellow-300",
      iconColor: "text-yellow-600",
      isPopular: true,
      features: [
        "Unlimited Listings",
        "Real-time Analytics",
        "90 Days Listing",
        "24/7 Phone Support",
        "4K Property Photos",
        "Virtual Tours",
        "Featured Listings",
        "Social Media Promotion"
      ]
    },
    {
      name: "Platinum",
      price: "299",
      icon: <Trophy className="w-8 h-8" />,
      color: "bg-gradient-to-b from-slate-50 to-slate-100",
      borderColor: "border-slate-300",
      hoverColor: "hover:border-slate-400",
      iconColor: "text-slate-600",
      features: [
        "Unlimited Listings",
        "Custom Analytics",
        "Unlimited Duration",
        "Dedicated Account Manager",
        "Professional Photography",
        "Virtual Tours",
        "Premium Listings",
        "Marketing Campaign",
        "Custom Branding"
      ]
    }
  ];

  return (
    <div className="relative">
      {/* Enhanced Curved Background with Animation */}
      <div className="absolute top-0 left-0 right-0 h-[500px] bg-[#01375b] overflow-hidden">
        {/* Animated background particles */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute w-96 h-96 -top-48 -left-48 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
          <div className="absolute w-96 h-96 -top-48 -right-48 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
          <div className="absolute w-96 h-96 top-0 left-1/2 transform -translate-x-1/2 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0">
          <svg 
            viewBox="0 0 1440 320" 
            className="w-full h-auto"
            preserveAspectRatio="none"
          >
            <path 
              fill="#ffffff" 
              fillOpacity="1" 
              d="M0,160L48,165.3C96,171,192,181,288,176C384,171,480,149,576,149.3C672,149,768,171,864,176C960,181,1056,171,1152,165.3C1248,160,1344,160,1392,160L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
              className="transition-all duration-300 ease-in-out hover:scale-y-110"
            ></path>
          </svg>
        </div>
      </div>

      {/* Enhanced Content */}
      <div className="relative px-4 py-20 mx-auto max-w-7xl">
        {/* Enhanced Header with Animation */}
        <div className="text-center mb-20 transform hover:scale-105 transition-transform duration-300">
          <h1 className="text-5xl font-bold text-white mb-6 animate-fade-in">
            Choose Your Real Estate Plan
          </h1>
          <p className="text-blue-100 text-xl font-light animate-fade-in animation-delay-300">
            Select the perfect plan for your real estate business
          </p>
        </div>

        {/* Enhanced Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-8">
          {plans.map((plan, index) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl border-2 ${plan.borderColor} ${plan.hoverColor} ${plan.color} p-8
                transform hover:-translate-y-2 transition-all duration-300
                hover:shadow-[0_20px_50px_rgba(8,_112,_184,_0.7)]
                group animate-fade-in-up`}
              style={{
                animationDelay: `${index * 150}ms`,
              }}
            >
              {plan.isPopular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 animate-bounce">
                  <span className="bg-yellow-400 text-yellow-900 text-xs font-semibold px-6 py-2 rounded-full shadow-lg">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <div className={`inline-block rounded-full p-4 ${plan.color} ${plan.iconColor} mb-6
                  transform group-hover:scale-110 transition-transform duration-300`}>
                  {plan.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {plan.name}
                </h3>
                <div className="flex items-center justify-center">
                  <span className="text-sm text-gray-600">$</span>
                  <span className="text-5xl font-bold text-gray-900 mx-2 group-hover:text-blue-600 transition-colors duration-300">
                    {plan.price}
                  </span>
                  <span className="text-gray-600">/mo</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center space-x-3 text-gray-600 group-hover:text-gray-900 transition-colors duration-300">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full  py-4 px-6 rounded-xl font-semibold transition-all duration-300
                  transform hover:scale-105 hover:shadow-lg
                  ${plan.isPopular
                    ? 'bg-yellow-400 hover:bg-yellow-500 text-yellow-900'
                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                  }`}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Add required keyframes
const style = document.createElement('style');
style.textContent = `
  @keyframes blob {
    0% { transform: translate(0px, 0px) scale(1); }
    33% { transform: translate(30px, -50px) scale(1.1); }
    66% { transform: translate(-20px, 20px) scale(0.9); }
    100% { transform: translate(0px, 0px) scale(1); }
  }
  @keyframes fade-in {
    0% { opacity: 0; transform: translateY(20px); }
    100% { opacity: 1; transform: translateY(0); }
  }
  @keyframes fade-in-up {
    0% { opacity: 0; transform: translateY(40px); }
    100% { opacity: 1; transform: translateY(0); }
  }
  .animate-blob {
    animation: blob 7s infinite;
  }
  .animate-fade-in {
    animation: fade-in 1s ease-out forwards;
  }
  .animate-fade-in-up {
    animation: fade-in-up 0.8s ease-out forwards;
  }
  .animation-delay-2000 {
    animation-delay: 2s;
  }
  .animation-delay-4000 {
    animation-delay: 4s;
  }
  .animation-delay-300 {
    animation-delay: 300ms;
  }
`;
document.head.appendChild(style);

export default Plans;