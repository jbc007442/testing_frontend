import React, { useState, useEffect } from "react";
import {
  Search,
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Award,
  Building,
  Star,
  Building2,
  ArrowRight,
  XCircle,
} from "lucide-react";

const Agents = () => {
  const [agents, setAgents] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  // Simulated agent data
  useEffect(() => {
    const agentData = [
      {
        id: 1,
        name: "John Doe",
        location: "New York",
        specialization: "Residential",
        experience: 5,
        rating: 4.5,
        totalSales: 2000000,
        photo:
          "https://images.pexels.com/photos/27914301/pexels-photo-27914301/free-photo-of-reflexion-urbana.jpeg?auto=compress&cs=tinysrgb&w=800&lazy=load",
      },
      {
        id: 2,
        name: "Jane Smith",
        location: "San Francisco",
        specialization: "Commercial",
        experience: 10,
        rating: 4.8,
        totalSales: 5000000,
        photo:
          "https://images.pexels.com/photos/27914301/pexels-photo-27914301/free-photo-of-reflexion-urbana.jpeg?auto=compress&cs=tinysrgb&w=800&lazy=load",
      },
      {
        id: 3,
        name: "Jane Smith",
        location: "San Francisco",
        specialization: "Commercial",
        experience: 10,
        rating: 4.8,
        totalSales: 5000000,
        photo:
          "https://images.pexels.com/photos/27914301/pexels-photo-27914301/free-photo-of-reflexion-urbana.jpeg?auto=compress&cs=tinysrgb&w=800&lazy=load",
      },
      {
        id: 4,
        name: "Jane Smith",
        location: "San Francisco",
        specialization: "Commercial",
        experience: 10,
        rating: 4.8,
        totalSales: 5000000,
        photo:
          "https://images.pexels.com/photos/27914301/pexels-photo-27914301/free-photo-of-reflexion-urbana.jpeg?auto=compress&cs=tinysrgb&w=800&lazy=load",
      },
      {
        id: 5,
        name: "Jane Smith",
        location: "San Francisco",
        specialization: "Commercial",
        experience: 10,
        rating: 4.8,
        totalSales: 5000000,
        photo:
          "https://images.pexels.com/photos/27914301/pexels-photo-27914301/free-photo-of-reflexion-urbana.jpeg?auto=compress&cs=tinysrgb&w=800&lazy=load",
      },
      {
        id: 6,
        name: "Jane Smith",
        location: "San Francisco",
        specialization: "Commercial",
        experience: 10,
        rating: 4.8,
        totalSales: 5000000,
        photo:
          "https://images.pexels.com/photos/27914301/pexels-photo-27914301/free-photo-of-reflexion-urbana.jpeg?auto=compress&cs=tinysrgb&w=800&lazy=load",
      },
      {
        id: 7,
        name: "Jane Smith",
        location: "San Francisco",
        specialization: "Commercial",
        experience: 10,
        rating: 4.8,
        totalSales: 5000000,
        photo:
          "https://images.pexels.com/photos/27914301/pexels-photo-27914301/free-photo-of-reflexion-urbana.jpeg?auto=compress&cs=tinysrgb&w=800&lazy=load",
      },
      {
        id: 8,
        name: "Jane Smith",
        location: "San Francisco",
        specialization: "Commercial",
        experience: 10,
        rating: 4.8,
        totalSales: 5000000,
        photo:
          "https://images.pexels.com/photos/27914301/pexels-photo-27914301/free-photo-of-reflexion-urbana.jpeg?auto=compress&cs=tinysrgb&w=800&lazy=load",
      },
      {
        id: 9,
        name: "Jane Smith",
        location: "San Francisco",
        specialization: "Commercial",
        experience: 10,
        rating: 4.8,
        totalSales: 5000000,
        photo:
          "https://images.pexels.com/photos/27914301/pexels-photo-27914301/free-photo-of-reflexion-urbana.jpeg?auto=compress&cs=tinysrgb&w=800&lazy=load",
      },
      {
        id: 10,
        name: "Jane Smith",
        location: "San Francisco",
        specialization: "Commercial",
        experience: 10,
        rating: 4.8,
        totalSales: 5000000,
        photo:
          "https://images.pexels.com/photos/27914301/pexels-photo-27914301/free-photo-of-reflexion-urbana.jpeg?auto=compress&cs=tinysrgb&w=800&lazy=load",
      },
      {
        id: 11,
        name: "Jane Smith",
        location: "San Francisco",
        specialization: "Commercial",
        experience: 10,
        rating: 4.8,
        totalSales: 5000000,
        photo:
          "https://images.pexels.com/photos/27914301/pexels-photo-27914301/free-photo-of-reflexion-urbana.jpeg?auto=compress&cs=tinysrgb&w=800&lazy=load",
      },
      // Add more agents as needed
    ];
    setAgents(agentData);
  }, []);

  // Filter agents based on search term
  const filteredAgents = agents.filter(
    (agent) =>
      agent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      agent.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Main Content */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left Section - Agents Grid */}
        <div className="flex-1">
          {/* Search Section */}
          <div className="bg-white rounded-xl shadow-md p-6 mb-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search by name or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Agents Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredAgents.map((agent) => (
              <div
                key={agent.id}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl 
                     overflow-hidden transition-all duration-500 
                     hover:-translate-y-1 relative backdrop-blur-sm
                     border border-gray-100"
              >
                {/* Header Section */}
                <div className="relative w-full h-48">
                  <img
                    src={agent.photo}
                    alt={agent.name}
                    className="w-full h-full object-cover transition-transform duration-700 
                         group-hover:scale-105"
                  />
                  {/* Sophisticated Gradient Overlay */}
                  <div
                    className="absolute inset-0 bg-gradient-to-t 
                           from-gray-900 via-gray-900/70 to-transparent 
                           opacity-90 group-hover:opacity-75 transition-opacity duration-300"
                  />

                  {/* Agent Status Badge */}
                  <div
                    className="absolute top-4 left-4 px-3 py-1 bg-blue-500/90 backdrop-blur-sm 
                           rounded-full text-xs font-medium text-white 
                           flex items-center gap-1.5 shadow-lg"
                  >
                    <Star className="w-3.5 h-3.5" />
                    Top Agent
                  </div>

                  {/* Agent Info */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3
                      className="text-xl font-semibold text-white mb-1 
                            tracking-wide drop-shadow-md"
                    >
                      {agent.name}
                    </h3>
                    <p className="text-sm text-gray-200 flex items-center gap-1.5">
                      <MapPin className="w-4 h-4" />
                      {agent.location}
                    </p>
                  </div>

                  {/* WhatsApp Button */}
                  <div
                    className="absolute top-4 right-4 transform transition-transform duration-300 
                           group-hover:scale-110"
                  >
                    <a
                      href={`https://wa.me/${agent.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-10 h-10 rounded-full 
                           bg-gradient-to-r from-green-500 to-green-600 
                           hover:from-green-600 hover:to-green-700 
                           shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      <MessageCircle size={20} className="text-white" />
                    </a>
                  </div>
                </div>

                {/* Body Section */}
                <div className="p-6">
                  {/* Specialization with Icon */}
                  <div className="flex items-start gap-2 mb-4">
                    <Building className="w-5 h-5 text-blue-500 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-gray-900 mb-1">
                        Specialization
                      </p>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {agent.specialization}
                      </p>
                    </div>
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-gray-50 rounded-xl p-3">
                      <p className="text-xs text-gray-500 mb-1">Experience</p>
                      <p className="text-lg font-semibold text-gray-900 flex items-center gap-1">
                        <Award className="w-4 h-4 text-blue-500" />
                        {agent.experience} years
                      </p>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-3">
                      <p className="text-xs text-gray-500 mb-1">Total Sales</p>
                      <p className="text-lg font-semibold text-gray-900">
                        {agent.totalSales.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="grid grid-cols-2 gap-3">
                    <a
                      href={`tel:${agent.phone}`}
                      className="flex items-center justify-center gap-2 px-4 py-2.5 
                           text-sm font-medium text-white
                           bg-gradient-to-r from-blue-600 to-blue-700 
                           hover:from-blue-700 hover:to-blue-800
                           rounded-xl shadow-md hover:shadow-lg 
                           transition-all duration-300"
                    >
                      <Phone className="w-4 h-4" />
                      Call Now
                    </a>
                    <a
                      href={`mailto:${agent.email}`}
                      className="flex items-center justify-center gap-2 px-4 py-2.5 
                           text-sm font-medium text-white
                           bg-gradient-to-r from-gray-800 to-gray-900 
                           hover:from-gray-900 hover:to-black
                           rounded-xl shadow-md hover:shadow-lg 
                           transition-all duration-300"
                    >
                      <Mail className="w-4 h-4" />
                      Email
                    </a>
                  </div>
                </div>

                {/* Hover Decoration */}
                <div
                  className="absolute inset-0 border-2 border-blue-500/0 
                         rounded-2xl transition-all duration-300 
                         group-hover:border-blue-500/50"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Right Section - Advanced Search Form */}
        <div className="w-full lg:w-1/3">
  <div
    className="bg-gradient-to-br from-white to-gray-50/90 backdrop-blur-xl 
               rounded-3xl shadow-2xl p-8 sticky top-20 border border-gray-200"
  >
    {/* Header */}
    <div className="flex items-center gap-4 mb-8">
      <div className="p-3 bg-blue-50 rounded-xl shadow">
        <Search className="w-6 h-6 text-blue-600" />
      </div>
      <h2
        className="text-2xl font-extrabold bg-gradient-to-r from-gray-900 via-gray-700 
                   to-gray-600 bg-clip-text text-transparent"
      >
        Advanced Search
      </h2>
    </div>

    <form className="space-y-8">
      {/* Location Input */}
      <div className="group">
        <label className="flex items-center gap-2 text-gray-800 font-semibold mb-3 text-sm">
          <MapPin className="w-5 h-5 text-blue-600" />
          Location
        </label>
        <div className="relative">
          <input
            type="text"
            placeholder="Enter location"
            className="w-full px-5 py-3 rounded-2xl border border-gray-300 
                     bg-white focus:outline-none focus:ring-2 focus:ring-blue-200 
                     focus:border-blue-500 transition duration-300
                     placeholder-gray-400 text-gray-700 shadow-sm hover:shadow-md"
          />
          <XCircle
            className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 
                        text-gray-400 opacity-0 group-hover:opacity-100 
                        hover:text-gray-600 cursor-pointer transition-opacity"
          />
        </div>
      </div>

      {/* Specialization Select */}
      <div className="group">
        <label className="flex items-center gap-2 text-gray-800 font-semibold mb-3 text-sm">
          <Building2 className="w-5 h-5 text-blue-600" />
          Specialization
        </label>
        <div className="relative">
          <select
            className="w-full px-5 py-3 rounded-2xl border border-gray-300 
                      bg-white focus:outline-none focus:ring-2 focus:ring-blue-200 
                      focus:border-blue-500 transition duration-300
                      text-gray-700 shadow-sm hover:shadow-md appearance-none"
          >
            <option value="">All Specializations</option>
            <option value="Residential">Residential</option>
            <option value="Commercial">Commercial</option>
            <option value="Luxury">Luxury</option>
          </select>
          <ArrowRight
            className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 
                       text-gray-400 transform rotate-90 pointer-events-none"
          />
        </div>
      </div>

      {/* Experience Input */}
      <div className="group">
        <label className="flex items-center gap-2 text-gray-800 font-semibold mb-3 text-sm">
          <Award className="w-5 h-5 text-blue-600" />
          Experience
        </label>
        <div className="relative">
          <input
            type="number"
            placeholder="Minimum years of experience"
            className="w-full px-5 py-3 rounded-2xl border border-gray-300 
                     bg-white focus:outline-none focus:ring-2 focus:ring-blue-200 
                     focus:border-blue-500 transition duration-300
                     placeholder-gray-400 text-gray-700 shadow-sm hover:shadow-md"
          />
          <XCircle
            className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 
                        text-gray-400 opacity-0 group-hover:opacity-100 
                        hover:text-gray-600 cursor-pointer transition-opacity"
          />
        </div>
      </div>

      {/* Search Button */}
      <button
        className="w-full bg-gradient-to-r from-blue-500 to-blue-600 
                   text-white py-3.5 rounded-2xl font-semibold
                   hover:from-blue-600 hover:to-blue-700 
                   focus:ring-2 focus:ring-blue-400 focus:ring-offset-2
                   transition-all duration-300 shadow-lg hover:shadow-2xl
                   flex items-center justify-center gap-2 group"
      >
        <Search
          className="w-5 h-5 transition-transform duration-300 
                   group-hover:scale-110"
        />
        <span>Search Agents</span>
      </button>
    </form>

    {/* Decorative Elements */}
    <div
      className="absolute top-0 right-0 w-36 h-36 bg-blue-500/10 
                 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"
    />
    <div
      className="absolute bottom-0 left-0 w-36 h-36 bg-purple-500/10 
                 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"
    />
  </div>
</div>

      </div>
    </div>
  );
};

export default Agents;
