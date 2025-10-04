import React, { useState } from "react";
import {
  MapPin,
  Video,
  Home,
  Building,
  HelpCircle,
  BedDouble,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  ChevronDown,
  CircleDollarSign,
  Users,
  Clock,
  CreditCard,
  Settings,
  Mail,
  UserPlus,
  Heart,
  Share2,
  Bed,
  Bath,
  Square,
  Car,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const PropertyTabs = () => {
  const [activeTab, setActiveTab] = useState("Home");
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Sample property images
  const propertyImages = [
    "https://images.pexels.com/photos/690806/pexels-photo-690806.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/403495/pexels-photo-403495.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/1755086/pexels-photo-1755086.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/1089030/pexels-photo-1089030.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/2608519/pexels-photo-2608519.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/690806/pexels-photo-690806.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/403495/pexels-photo-403495.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/1755086/pexels-photo-1755086.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/1089030/pexels-photo-1089030.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/2608519/pexels-photo-2608519.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/690806/pexels-photo-690806.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/403495/pexels-photo-403495.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/1755086/pexels-photo-1755086.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/1089030/pexels-photo-1089030.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/2608519/pexels-photo-2608519.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/690806/pexels-photo-690806.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/403495/pexels-photo-403495.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/1755086/pexels-photo-1755086.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/1089030/pexels-photo-1089030.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/2608519/pexels-photo-2608519.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/690806/pexels-photo-690806.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/403495/pexels-photo-403495.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/1755086/pexels-photo-1755086.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/1089030/pexels-photo-1089030.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/2608519/pexels-photo-2608519.jpeg?auto=compress&cs=tinysrgb&w=800",
  ];

  const nextImage = () => {
    setCurrentImageIndex((prev) =>
      prev === propertyImages.length - 1 ? 0 : prev + 1
    );
  };

  const previousImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? propertyImages.length - 1 : prev - 1
    );
  };

  const videoURL = "https://www.youtube.com/embed/idIxqxQvVtI";

  const togglePlay = () => setIsPlaying(!isPlaying);
  const toggleMute = () => setIsMuted(!isMuted);

  const tabs = [
    "Home",
    "Description",
    "Video",
    "Amenities",
    "Floor-Plans",
    "Maps",
    "FAQ's",
  ];

  const floorPlans = [
    {
      type: "1 Bedroom",
      image:
        "https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=800",
      details: {
        beds: 1,
        baths: 1,
        sqft: 750,
        price: 1500,
      },
    },
    {
      type: "2 Bedroom",
      image:
        "https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=800",
      details: {
        beds: 2,
        baths: 2,
        sqft: 1100,
        price: 2200,
      },
    },
  ];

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
            <span className="text-lg font-normal text-gray-900">
              {question}
            </span>
          </div>
          <ChevronDown
            className={`w-6 h-6 text-gray-500 transition-transform duration-200 ${isOpen ? "transform rotate-180 duration-1000" : ""
              }`}
          />
        </button>

        <div
          className={`overflow-hidden transition-all duration-200 ${isOpen ? "opacity-100" : "opacity-0 max-h-0"
            }`}
        >
          <div className="p-4 ml-11">
            <div className="text-gray-600">{children}</div>
          </div>
        </div>
      </div>
    );
  };

  const [openIndex, setOpenIndex] = useState(null);

  // Function to determine icon based on question content
  const getIcon = (question) => {
    if (
      question.toLowerCase().includes("seats") ||
      question.toLowerCase().includes("team")
    )
      return Users;
    if (
      question.toLowerCase().includes("price") ||
      question.toLowerCase().includes("cost")
    )
      return CircleDollarSign;
    if (question.toLowerCase().includes("invoice")) return Mail;
    if (question.toLowerCase().includes("admin")) return Settings;
    if (question.toLowerCase().includes("billing")) return CreditCard;
    if (question.toLowerCase().includes("added")) return UserPlus;
    return Clock; // default icon
  };

  const faqs = [
    {
      question:
        "Where can I see a breakdown of my full seats and associated costs?",
      answer:
        "You can view your seat breakdown and costs in your account dashboard under 'Billing & Seats'. This section provides a detailed overview of all active seats and their associated monthly or annual costs.",
    },
    {
      question: "What's the difference between a full seat and an editor seat?",
      answer:
        "A full seat provides complete access to all platform features, while an editor seat has limited access focused on content editing capabilities only.",
    },
    {
      question: "How does team-based pricing work?",
      answer:
        "Team-based pricing scales with your team size. You'll be charged based on the number of active seats, with volume discounts available for larger teams.",
    },
    {
      question: "How can I adjust who has admin privileges?",
      answer:
        "Admin privileges can be managed in the team settings section. Only existing admins can modify these permissions for other team members.",
    },
    {
      question: "Can you send me an invoice?",
      answer:
        "Yes, invoices are automatically generated and sent to your billing email address. You can also download past invoices from the billing section.",
    },
    {
      question: "What if more people are added to my team every month?",
      answer:
        "Your billing will automatically adjust to accommodate new team members. You'll only be charged for active seats on a prorated basis.",
    },
  ];

  return (
    <div className="px-4 py-8 bg-gray-50">
      {/* Top Navigation Links */}
      <div className="lg:flex hidden justify-center space-x-12 mb-8 sticky top-0 bg-gray-50 py-8 z-50">
        {tabs.map((item) => (
          <a
            key={item}
            href={`#${item.replace(/\s+/g, "-")}`}
            onClick={(e) => {
              e.preventDefault();
              setActiveTab(item);
              document
                .getElementById(item.replace(/\s+/g, "-"))
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className={`text-gray-500 font-semibold border-2 py-2 px-8 rounded transition-all duration-200 hover:border-[#01375b] ${activeTab === item
              ? "border-[#01375b] text-white bg-[#01375b]"
              : "border-gray-200  hover:text-[#01375b] "
              }`}
          >
            {item}
          </a>
        ))}
      </div>

      {/* Main Content - Two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* left Column - Contact Form */}
        <div className="">
          <div className="sticky top-32">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-2xl font-bold mb-4">Request a Call Back</h2>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    * Full Name
                  </label>
                  <input
                    type="text"
                    className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    * Mobile Number
                  </label>
                  <div className="flex">
                    <select className="px-4 py-2 border border-gray-300 rounded-l-lg focus:ring focus:ring-blue-500 focus:border-blue-500">
                      <option>IN (+91)</option>
                      {/* Add more country codes */}
                    </select>
                    <input
                      type="text"
                      className="flex-grow px-4 py-2 border-t border-b border-r border-gray-300 rounded-r-lg focus:ring focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Enter your mobile number"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Email ID
                  </label>
                  <input
                    type="email"
                    className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring focus:ring-orange-500 focus:border-orange-500"
                    placeholder="Enter your email ID"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    * Message
                  </label>
                  <textarea
                    className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring focus:ring-orange-500 focus:border-orange-500"
                    placeholder="I am interested in 4S The Aurrum."
                    rows="3"
                  />
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    className="h-4 w-4 text-blue-500 border-gray-300 rounded focus:ring focus:ring-blue-500 focus:border-blue-500"
                  />
                  <label className="ml-2 text-sm text-gray-700">
                    I agree to the{" "}
                    <a href="#" className="text-blue-500 underline">
                      Terms of Use
                    </a>
                  </label>
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition duration-200"
                >
                  Request a Call Back
                </button>
              </form>
            </div>
          </div>
        </div>
        <div className="lg:col-span-2">
          <div className="" id="Home"></div>
          <div className="max-w-7xl mx-auto px-4">
            <div className="space-y-12">
              <div id="Home">
                <div className="max-w-7xl mx-auto px-4 pb-8">
                  {/* Main Image Gallery */}
                  <div className="relative">
                    {/* Large Main Image */}
                    <div className="relative h-[600px] rounded-xl overflow-hidden">
                      <img
                        src={propertyImages[currentImageIndex]}
                        alt={`Property view ${currentImageIndex + 1}`}
                        className="w-full h-full object-cover"
                      />

                      {/* Image Navigation Overlay */}
                      <div className="absolute inset-0 flex items-center justify-between p-4">
                        <button
                          onClick={previousImage}
                          className="p-2 bg-white/80 rounded-full hover:bg-white transition-colors"
                        >
                          <ChevronLeft className="w-6 h-6" />
                        </button>
                        <button
                          onClick={nextImage}
                          className="p-2 bg-white/80 rounded-full hover:bg-white transition-colors"
                        >
                          <ChevronRight className="w-6 h-6" />
                        </button>
                      </div>

                      {/* Image Counter */}
                      <div className="absolute bottom-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm">
                        {currentImageIndex + 1} / {propertyImages.length}
                      </div>
                    </div>

                    {/* Thumbnail Strip */}
                    <div className="flex gap-2 mt-4 overflow-x-auto pb-2">
                      {propertyImages.map((image, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentImageIndex(index)}
                          className={`relative flex-shrink-0 w-24 h-24 rounded-lg overflow-hidden 
                ${currentImageIndex === index
                              ? "ring-2 ring-blue-600"
                              : "opacity-70"
                            }`}
                        >
                          <img
                            src={image}
                            alt={`Thumbnail ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Property Information */}
                  <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Info */}
                    <div className="lg:col-span-2">
                      <div className="flex justify-between items-start">
                        <div>
                          <h1 className="text-3xl font-bold">
                            Modern Luxury Villa
                          </h1>
                          <p className="text-gray-600 mt-2 flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            123 Luxury Lane, Beverly Hills, CA 90210
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <button className="p-2 border rounded-full hover:bg-gray-50 transition-colors">
                            <Heart className="w-6 h-6" />
                          </button>
                          <button className="p-2 border rounded-full hover:bg-gray-50 transition-colors">
                            <Share2 className="w-6 h-6" />
                          </button>
                        </div>
                      </div>

                      {/* Key Features */}
                      <div className="grid grid-cols-4 gap-4 mt-6">
                        <div className="flex items-center gap-2">
                          <Bed className="w-5 h-5 text-gray-600" />
                          <span>4 Beds</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Bath className="w-5 h-5 text-gray-600" />
                          <span>3 Baths</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Square className="w-5 h-5 text-gray-600" />
                          <span>2,500 sqft</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Car className="w-5 h-5 text-gray-600" />
                          <span>2 Garage</span>
                        </div>
                      </div>

                      {/* Description */}
                      <div className="mt-6">
                        <p className="text-gray-600 leading-relaxed">
                          This stunning modern villa offers the perfect blend of
                          luxury and comfort. Featuring high-end finishes
                          throughout, an open concept living space, gourmet
                          kitchen with top-of-the-line appliances, and a
                          spacious primary suite. The outdoor space includes a
                          pool, spa, and outdoor kitchen perfect for
                          entertaining.
                        </p>
                      </div>

                      {/* Quick Links */}
                      <div className="mt-6 flex flex-wrap gap-4">
                        <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                          View Virtual Tour <ArrowRight className="w-4 h-4" />
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                          Download Brochure <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Price Card */}
                    <div className="bg-white rounded-xl shadow-lg p-6 h-fit">
                      <div className="text-center pb-6 border-b">
                        <h2 className="text-3xl font-bold text-blue-600">
                          $2,500,000
                        </h2>
                        <p className="text-gray-600 mt-2">Est. $9,800/mo</p>
                      </div>

                      <div className="mt-6 space-y-4">
                        <button className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                          Schedule a Tour
                        </button>
                        <button className="w-full py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                          Request Info
                        </button>
                      </div>

                      {/* Agent Info */}
                      <div className="mt-6 pt-6 border-t">
                        <div className="flex items-center gap-4">
                          <img
                            src="/api/placeholder/100/100"
                            alt="Agent"
                            className="w-12 h-12 rounded-full"
                          />
                          <div>
                            <h3 className="font-semibold">John Smith</h3>
                            <p className="text-gray-600 text-sm">
                              Lead Real Estate Agent
                            </p>
                          </div>
                        </div>
                        <button className="w-full mt-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                          Contact Agent
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Description Section */}
              <div
                className="bg-white rounded-lg shadow-md p-6"
                id="Description"
              >
                <h2 className="text-2xl font-bold mb-4">
                  Property Description
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  Luxurious modern apartment located in the heart of the city.
                  This stunning property features high-end finishes, spacious
                  living areas, and breathtaking views. Perfect for those
                  seeking comfort and convenience in an urban setting.
                </p>
                <div className="mt-4 grid grid-cols-3 gap-4">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="font-semibold">Built</p>
                    <p className="text-gray-600">2022</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="font-semibold">Property Type</p>
                    <p className="text-gray-600">Apartment</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="font-semibold">Size</p>
                    <p className="text-gray-600">1,200 sqft</p>
                  </div>
                </div>
              </div>

              {/* Video Section */}
              <div className="bg-white rounded-lg shadow-md p-6" id="Video">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <Video className="w-6 h-6" />
                  Virtual Tour
                </h2>

                <div className="relative">
                  {/* Video Container */}
                  <div className="aspect-video bg-black rounded-lg overflow-hidden">
                    <iframe
                      src={videoURL}
                      className="w-full h-full"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>

                    {/* Play/Pause Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 transition-opacity hover:bg-opacity-40">
                      <button
                        onClick={togglePlay}
                        className="w-16 h-16 bg-white bg-opacity-90 rounded-full flex items-center justify-center transition-transform hover:scale-110"
                      >
                        {isPlaying ? (
                          <Pause className="w-8 h-8 text-gray-900" />
                        ) : (
                          <Play className="w-8 h-8 text-gray-900 ml-1" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Video Controls */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                    {/* Progress Bar */}
                    <div className="w-full bg-gray-200 rounded-full h-1 mb-4 cursor-pointer">
                      <div
                        className="bg-blue-600 h-1 rounded-full relative"
                        style={{ width: `${progress}%` }}
                      >
                        <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-3 h-3 bg-blue-600 rounded-full" />
                      </div>
                    </div>

                    {/* Controls */}
                    <div className="flex items-center justify-between text-white">
                      <div className="flex items-center gap-4">
                        <button
                          onClick={togglePlay}
                          className="hover:text-blue-400 transition-colors"
                        >
                          {isPlaying ? (
                            <Pause className="w-5 h-5" />
                          ) : (
                            <Play className="w-5 h-5" />
                          )}
                        </button>
                        <button
                          onClick={toggleMute}
                          className="hover:text-blue-400 transition-colors"
                        >
                          {isMuted ? (
                            <VolumeX className="w-5 h-5" />
                          ) : (
                            <Volume2 className="w-5 h-5" />
                          )}
                        </button>
                        <span className="text-sm">0:00 / 3:45</span>
                      </div>

                      <div className="flex items-center gap-4">
                        <button className="hover:text-blue-400 transition-colors">
                          <Maximize className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Video Information */}
                <div className="mt-4">
                  <h3 className="font-semibold text-lg">
                    Property Virtual Tour
                  </h3>
                  <p className="text-gray-600 mt-2">
                    Take a comprehensive virtual tour of this stunning property.
                    Experience every room and amenity in stunning detail.
                  </p>
                  <div className="flex gap-4 mt-4">
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                      Download Tour (MP4)
                    </button>
                    <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                      Share Tour
                    </button>
                  </div>
                </div>
              </div>

              {/* Amenities Section */}
              <div className="bg-white rounded-lg shadow-md p-6" id="Amenities">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <Home className="w-6 h-6" />
                  Amenities
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {[
                    "Swimming Pool",
                    "Fitness Center",
                    "Parking",
                    "Security",
                    "Pet Friendly",
                    "Garden",
                  ].map((amenity) => (
                    <div
                      key={amenity}
                      className="flex items-center p-3 bg-gray-50 rounded-lg"
                    >
                      <span className="text-gray-700">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floor Plans Section */}
              <div
                className="bg-white rounded-lg shadow-md p-6"
                id="Floor-Plans"
              >
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <Building className="w-6 h-6" />
                  Floor Plans
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {floorPlans.map((plan) => (
                    <div
                      key={plan.type}
                      className="border rounded-lg p-4 hover:shadow-lg transition-shadow"
                    >
                      <h3 className="font-semibold text-lg mb-2">
                        {plan.type}
                      </h3>
                      <div className="relative">
                        <img
                          src={plan.image}
                          alt={`${plan.type} floor plan`}
                          className="w-full rounded-lg mb-4"
                        />
                        <div className="absolute top-2 right-2 bg-white px-3 py-1 rounded-full shadow-md">
                          <span className="font-semibold">
                            ${plan.details.price}/mo
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4 mt-4">
                        <div className="flex items-center gap-2">
                          <BedDouble className="w-5 h-5 text-gray-600" />
                          <span>{plan.details.beds} Bed</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Bath className="w-5 h-5 text-gray-600" />
                          <span>{plan.details.baths} Bath</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Square className="w-5 h-5 text-gray-600" />
                          <span>{plan.details.sqft} sqft</span>
                        </div>
                      </div>

                      <button className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors">
                        View Details
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Maps Section */}
              <div className="bg-white rounded-lg shadow-md p-6" id="Maps">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <MapPin className="w-6 h-6" />
                  Location
                </h2>
                <div className=" bg-gray-100 rounded-lg flex items-center justify-center">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=..." // Replace with the URL you want to embed
                    className="w-full h-[30vh] rounded shadow"
                    title="Map"
                    allowFullScreen
                  />
                </div>
                <div className="mt-4">
                  <h3 className="font-semibold mb-2">Nearby Places</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Shopping Mall - 0.5 miles</li>
                    <li>• Metro Station - 0.3 miles</li>
                    <li>• Park - 0.2 miles</li>
                  </ul>
                </div>
              </div>

              {/* FAQs Section */}
              <div className="bg-white rounded-lg shadow-md p-6" id="FAQ's">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <HelpCircle className="w-6 h-6" />
                  Frequently Asked Questions
                </h2>
                <div className="space-y-12 ">
                  {faqs.map((faq, index) => (
                    <FAQItem
                      key={index}
                      question={faq.question}
                      icon={getIcon(faq.question)}
                      isOpen={openIndex === index}
                      onClick={() =>
                        setOpenIndex(openIndex === index ? null : index)
                      }
                    >
                      {faq.answer}
                    </FAQItem>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyTabs;
