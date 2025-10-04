import React, { useState } from "react";
import {
  User,
  Phone,
  Mail,
  MessageSquare,
  Send,
  CheckCircle,
  Instagram,
  Facebook,
  Linkedin,
  Twitter,
  MapPin,
  Clock,
} from "lucide-react";

const AnimatedInput = ({
  icon: Icon,
  type,
  name,
  placeholder,
  value,
  onChange,
  required,
}) => {
  const isFilled = value && value.trim().length > 0;

  return (
    <div className="relative group mb-6">
      <div
        className={`absolute left-4 top-1/2 -translate-y-1/2 transition-all duration-500 ${
          isFilled
            ? "text-[#01375b] scale-110"
            : "text-gray-400 group-hover:text-[#01375b]/70"
        }`}
      >
        <Icon className="w-5 h-5" />
      </div>

      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full pl-12 pr-4 py-5 bg-gray-50/30 text-gray-800 border-b-2 border-gray-200 focus:outline-none focus:ring-0 focus:border-[#01375b] rounded-t-xl backdrop-blur-sm transition-all duration-300 text-lg placeholder-transparent peer"
        placeholder={placeholder}
      />

      <label
        className={`absolute left-12 transition-all duration-300 pointer-events-none ${
          isFilled
            ? "-top-2 text-xs text-[#01375b] font-semibold"
            : "top-1/2 -translate-y-1/2 text-gray-500 text-base"
        }`}
      >
        {placeholder}
      </label>
    </div>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: "",
        phone: "",
        email: "",
        message: "",
      });
    }, 3000);
  };

  const socialLinks = [
    { Icon: Instagram, link: "#", label: "Instagram" },
    { Icon: Facebook, link: "#", label: "Facebook" },
    { Icon: Linkedin, link: "#", label: "LinkedIn" },
    { Icon: Twitter, link: "#", label: "Twitter" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-6">
      <div className="container max-w-7xl mx-auto">
        <div className="bg-white/80 backdrop-blur-lg rounded-3xl overflow-hidden shadow-2xl border border-gray-100">
          <div className="text-center mb-12 bg-blue-50 p-8">
            <h2 className="text-4xl font-bold text-gray-800">Contact Us</h2>
            <p className="text-gray-600">
              We'd love to hear from you. Fill out the form or visit us at our
              location.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-12 p-8">
            {/* Form Section */}
            <div className="w-full lg:w-1/2">
              {submitted ? (
                <div className="text-center h-full flex flex-col items-center justify-center">
                  <div className="relative">
                    <div className="absolute inset-0 animate-ping bg-[#01375b]/20 rounded-full"></div>
                    <CheckCircle className="relative w-32 h-32 text-[#01375b]" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-800 mt-8 mb-4">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-gray-600 text-lg">
                    We'll get back to you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <AnimatedInput
                    icon={User}
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                  <AnimatedInput
                    icon={Phone}
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleInputChange}
                  />
                  <AnimatedInput
                    icon={Mail}
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                  <div className="relative group mb-6">
                    <div className="absolute left-4 top-5 text-gray-400 group-hover:text-[#01375b]/70 transition-colors duration-300">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows="4"
                      className="w-full pl-12 pr-4 py-5 bg-gray-50/30 text-gray-800 border-b-2 border-gray-200 rounded-t-xl focus:outline-none focus:ring-0 focus:border-[#01375b] backdrop-blur-sm transition-all duration-300 placeholder-transparent peer resize-none"
                      placeholder="Your Message"
                    />
                    <label
                      className="absolute left-12 top-5 text-gray-400 transition-all duration-300 peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-base peer-focus:-top-2 peer-focus:text-xs peer-focus:text-[#01375b]"
                    >
                      Your Message
                    </label>
                  </div>
                  <button
                    type="submit"
                    className="w-full py-4 bg-[#01375b] text-white font-bold rounded-xl transition-all duration-300 hover:bg-[#01375b]/90 hover:shadow-lg hover:shadow-[#01375b]/20"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>

            {/* Map Section */}
            <div className="w-full lg:w-1/2 rounded-2xl overflow-hidden shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.2219901290355!2d-74.00369368400567!3d40.71312937933185!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a47df06b185%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sus!4v1623164983123!5m2!1sen!2sus"
                width="100%"
                height="100%"
                className="w-full h-96 lg:h-full"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                title="Location Map"
              ></iframe>
            </div>
          </div>

          {/* Social Media Section */}
          <div className="p-8 bg-gradient-to-br from-blue-50 to-gray-100 border-t">
            <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">
              Connect With Us
            </h3>
            <div className="flex justify-center gap-6">
              {socialLinks.map(({ Icon, link, label }, index) => (
                <a
                  key={index}
                  href={link}
                  aria-label={label}
                  className="group relative"
                >
                  <div className="absolute inset-0 bg-[#01375b] w-12 h-12 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-lg"></div>
                  <div className="relative flex items-center justify-center w-12 h-12 bg-[#01375b] rounded-xl shadow-md transition-all duration-300 group-hover:shadow-lg group-hover:scale-110">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
