import React, { useState } from 'react';
import { ChevronDown, X, CircleDollarSign, Users, Clock, CreditCard, Settings, Mail, UserPlus } from 'lucide-react';

const FAQItem = ({ question, children, icon: Icon, isOpen, onClick }) => {
  return (
    <div className="">
      <button
        onClick={onClick}
        className="w-full bg-gray-50 hover:bg-gray-100 p-4 rounded-lg flex items-center justify-between transition-all duration-200 group border-l-4 border-[#01375b]"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-blue-100">
            <Icon className="w-4 h-4 text-blue-600" />
          </div>
          <span className="text-lg font-normal text-gray-900">{question}</span>
        </div>
        <ChevronDown
          className={`w-6 h-6 text-gray-500 transition-transform duration-200 ${
            isOpen ? "transform rotate-180 duration-1000" : ""
          }`}
        />
      </button>
      
      <div
        className={`overflow-hidden transition-all duration-200 ${
          isOpen ? "opacity-100" : "opacity-0 max-h-0"
        }`}
      >
        <div className="p-4 ml-11">
          <div className="text-gray-600">{children}</div>
        </div>
      </div>
    </div>
  );
};

const Faqs = () => {
  const [openIndex, setOpenIndex] = useState(null);

  // Function to determine icon based on question content
  const getIcon = (question) => {
    if (question.toLowerCase().includes('seats') || question.toLowerCase().includes('team')) return Users;
    if (question.toLowerCase().includes('price') || question.toLowerCase().includes('cost')) return CircleDollarSign;
    if (question.toLowerCase().includes('invoice')) return Mail;
    if (question.toLowerCase().includes('admin')) return Settings;
    if (question.toLowerCase().includes('billing')) return CreditCard;
    if (question.toLowerCase().includes('added')) return UserPlus;
    return Clock; // default icon
  };

  const faqs = [
    {
      question: "Where can I see a breakdown of my full seats and associated costs?",
      answer: "You can view your seat breakdown and costs in your account dashboard under 'Billing & Seats'. This section provides a detailed overview of all active seats and their associated monthly or annual costs.",
    },
    {
      question: "What's the difference between a full seat and an editor seat?",
      answer: "A full seat provides complete access to all platform features, while an editor seat has limited access focused on content editing capabilities only.",
    },
    {
      question: "How does team-based pricing work?",
      answer: "Team-based pricing scales with your team size. You'll be charged based on the number of active seats, with volume discounts available for larger teams.",
    },
    {
      question: "How can I adjust who has admin privileges?",
      answer: "Admin privileges can be managed in the team settings section. Only existing admins can modify these permissions for other team members.",
    },
    {
      question: "Can you send me an invoice?",
      answer: "Yes, invoices are automatically generated and sent to your billing email address. You can also download past invoices from the billing section.",
    },
    {
      question: "What if more people are added to my team every month?",
      answer: "Your billing will automatically adjust to accommodate new team members. You'll only be charged for active seats on a prorated basis.",
    },
    {
      question: "What happens if someone leaves?",
      answer: "When someone leaves your team, you can remove their seat and your billing will adjust accordingly at the start of the next billing cycle.",
    },
    {
      question: "What happens if someone leaves?",
      answer: "When someone leaves your team, you can remove their seat and your billing will adjust accordingly at the start of the next billing cycle.",
    },
    {
      question: "What happens if someone leaves?",
      answer: "When someone leaves your team, you can remove their seat and your billing will adjust accordingly at the start of the next billing cycle.",
    },
  ];

  return (
    <div className="relative w-full px-4 py-12 flex gap-2">
      <div className="mb-8 w-1/2 relative">
        <div className="sticky top-32 text-center">
          <h2 className="text-6xl font-medium text-gray-900 mb-4">
            Pricing FAQs
          </h2>
          <a href="#" className="text-gray-900 underline hover:text-gray-600 transition-colors">
            See more FAQs
          </a>
        </div>
      </div>

      <div className="space-y-12 w-1/2 ">
        {faqs.map((faq, index) => (
          <FAQItem
            key={index}
            question={faq.question}
            icon={getIcon(faq.question)}
            isOpen={openIndex === index}
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
          >
            {faq.answer}
          </FAQItem>
        ))}
      </div>
    </div>
  );
};

export default Faqs;