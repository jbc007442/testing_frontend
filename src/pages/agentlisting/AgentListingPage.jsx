import React, { useState, useEffect } from "react";
import { Search, MapPin, Star, Phone, Mail, Mic } from "lucide-react";

const AgentListingPage = () => {
    const [agents, setAgents] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [isListening, setIsListening] = useState(false);

    useEffect(() => {
        const agentData = [
            {
                id: 1,
                name: "John Doe",
                location: "New York",
                specialization: "Residential",
                experience: 1,
                rating: 4.5,
                totalSales: 2000000,
                photo:
                    "https://images.pexels.com/photos/1820919/pexels-photo-1820919.jpeg?auto=compress&cs=tinysrgb&w=800",
            },
            {
                id: 2,
                name: "kumar",
                location: "New York",
                specialization: "Residential",
                experience: 2,
                rating: 4.5,
                totalSales: 2000000,
                photo:
                    "https://images.pexels.com/photos/1820919/pexels-photo-1820919.jpeg?auto=compress&cs=tinysrgb&w=800",
            },
            {
                id: 3,
                name: "ammy",
                location: "delhi",
                specialization: "Residential",
                experience: 3,
                rating: 4.5,
                totalSales: 2000000,
                photo:
                    "https://images.pexels.com/photos/1820919/pexels-photo-1820919.jpeg?auto=compress&cs=tinysrgb&w=800",
            },
            {
                id: 4,
                name: "punit",
                location: "mumbai",
                specialization: "Residential",
                experience: 4,
                rating: 4.5,
                totalSales: 2000000,
                photo:
                    "https://images.pexels.com/photos/1820919/pexels-photo-1820919.jpeg?auto=compress&cs=tinysrgb&w=800",
            },
            {
                id: 5,
                name: "rohit",
                location: "city",
                specialization: "Residential",
                experience: 5,
                rating: 4.5,
                totalSales: 2000000,
                photo:
                    "https://images.pexels.com/photos/1820919/pexels-photo-1820919.jpeg?auto=compress&cs=tinysrgb&w=800",
            },
            {
                id: 6,
                name: "vishal",
                location: "New York",
                specialization: "Residential",
                experience: 5,
                rating: 4.5,
                totalSales: 2000000,
                photo:
                    "https://images.pexels.com/photos/1820919/pexels-photo-1820919.jpeg?auto=compress&cs=tinysrgb&w=800",
            },
            {
                id: 7,
                name: "vishal",
                location: "New York",
                specialization: "Residential",
                experience: 5,
                rating: 4.5,
                totalSales: 2000000,
                photo:
                    "https://images.pexels.com/photos/1820919/pexels-photo-1820919.jpeg?auto=compress&cs=tinysrgb&w=800",
            },
            {
                id: 8,
                name: "vishal",
                location: "New York",
                specialization: "Residential",
                experience: 5,
                rating: 4.5,
                totalSales: 2000000,
                photo:
                    "https://images.pexels.com/photos/1820919/pexels-photo-1820919.jpeg?auto=compress&cs=tinysrgb&w=800",
            },
            {
                id: 9,
                name: "vishal",
                location: "New York",
                specialization: "Residential",
                experience: 5,
                rating: 4.5,
                totalSales: 2000000,
                photo:
                    "https://images.pexels.com/photos/1820919/pexels-photo-1820919.jpeg?auto=compress&cs=tinysrgb&w=800",
            },
            {
                id: 10,
                name: "vishal",
                location: "New York",
                specialization: "Residential",
                experience: 5,
                rating: 4.5,
                totalSales: 2000000,
                photo:
                    "https://images.pexels.com/photos/1820919/pexels-photo-1820919.jpeg?auto=compress&cs=tinysrgb&w=800",
            },
            {
                id: 11,
                name: "vishal",
                location: "New York",
                specialization: "Residential",
                experience: 5,
                rating: 4.5,
                totalSales: 2000000,
                photo:
                    "https://images.pexels.com/photos/1820919/pexels-photo-1820919.jpeg?auto=compress&cs=tinysrgb&w=800",
            },
            // More agents...
        ];
        setAgents(agentData);
    }, []);

    const filteredAgents = agents.filter(
        (agent) =>
            agent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            agent.location.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const startListening = () => {
        if (!("webkitSpeechRecognition" in window)) {
            alert("Voice recognition not supported in this browser.");
            return;
        }

        const recognition = new window.webkitSpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = "en-US";

        recognition.start();
        setIsListening(true);

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            setSearchTerm(transcript);
            setIsListening(false);
        };

        recognition.onerror = () => setIsListening(false);
        recognition.onend = () => setIsListening(false);
    };

    return (
        <div className=" bg-gray-100 p-6">
            <div className="flex flex-col lg:flex-row gap-6">
                <div className="flex-1">
                    <div className="bg-white rounded-xl shadow-lg p-6 mb-8 sticky top-14 z-10 transition-all duration-300 ease-in-out transform hover:shadow-xl hover:-translate-y-1">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5 transition-colors duration-200 ease-in-out" />
                            <input
                                type="text"
                                placeholder="Search by name or location..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-12 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow duration-300 shadow-sm focus:shadow-lg"
                            />
                            <button
                                onClick={startListening}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-600 hover:text-blue-800 transition-colors duration-200"
                            >
                                <Mic
                                    className={`h-5 w-5 ${isListening ? "animate-pulse" : ""} transition-transform duration-200 transform hover:scale-110`}
                                />
                            </button>
                        </div>
                    </div>


                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                        {filteredAgents.map((agent) => (
                            <div
                                key={agent.id}
                                className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 transform hover:scale-105 hover:shadow-2xl"
                            >
                                <div className="p-6 border-b">
                                    <div className="flex items-start gap-4">
                                        <img
                                            src={agent.photo}
                                            alt={agent.name}
                                            className="w-20 h-20 rounded-lg object-cover transition-transform duration-200 ease-in-out hover:scale-105"
                                        />
                                        <div className="flex-1">
                                            <h3 className="text-lg font-bold text-gray-900">
                                                {agent.name}
                                            </h3>
                                            <p className="text-gray-600 flex items-center gap-1">
                                                <MapPin className="h-4 w-4 text-gray-500" />
                                                {agent.location}
                                            </p>
                                            <p className="text-gray-600 text-sm mt-1">
                                                {agent.specialization}
                                            </p>
                                            <span className="text-sm text-yellow-500 flex items-center gap-1">
                                                <Star className="h-4 w-4" />
                                                {agent.rating.toFixed(1)}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className="p-6">
                                    <p className="text-gray-700 text-sm mb-2">
                                        <strong>Experience:</strong> {agent.experience} years
                                    </p>
                                    <p className="text-gray-700 text-sm mb-2">
                                        <strong>Total Sales:</strong> $
                                        {agent.totalSales.toLocaleString()}
                                    </p>
                                    <div className="flex items-center gap-4 mt-4">
                                        <button className="flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors duration-200">
                                            <Phone className="h-4 w-4" />
                                            Call
                                        </button>
                                        <button className="flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors duration-200">
                                            <Mail className="h-4 w-4" />
                                            Email
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="w-full lg:w-1/3">
                    <div className="bg-white rounded-xl shadow-md p-6 sticky top-20">
                        <h2 className="text-xl font-semibold text-gray-800 mb-4">
                            Request a Call
                        </h2>
                        <form className="space-y-3 p-3">
                            <div>
                                <label className="block text-gray-700 font-medium mb-2">
                                    Your Name
                                </label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        placeholder="Enter your name"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-gray-700 font-medium mb-2">
                                    Phone Number
                                </label>
                                <div className="relative">
                                    <input
                                        type="tel"
                                        placeholder="Enter your phone number"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-gray-700 font-medium mb-2">
                                    Email
                                </label>
                                <div className="relative">
                                    <input
                                        type="email"
                                        placeholder="Enter your email address"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>


                            <div>
                                <label className="block text-gray-700 font-medium mb-2">
                                    Additional Message
                                </label>
                                <textarea
                                    rows="4"
                                    placeholder="Any additional details..."
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                ></textarea>
                            </div>

                            <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-200 shadow-md">
                                Request Call
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AgentListingPage;