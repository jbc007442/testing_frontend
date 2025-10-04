import React, { useState, useEffect } from "react";
import {
  GoogleMap,
  LoadScript,
  Marker,
  InfoWindow,
} from "@react-google-maps/api";
import {
  Phone,
  Mail,
  Bed,
  Bath,
  Ruler,
  MapPin,
  Star,
  Award,
  ArrowRight,
  X,
  CheckCircle,
  Sparkles,
} from "lucide-react";

// Updated with Indian Real Estate Data
const agentData = {
  name: "Aisha Sharma",
  title: "Principal Luxury Real Estate Consultant",
  phone: "+91 98765 43210",
  email: "aisha.sharma@luxuryestates.in",
  bio: "An award-winning real estate expert with a decade of experience in curating extraordinary living spaces across India's most prestigious locations.",
  avatar:
    "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=800",
  rating: 4.9,
  achievements: [
    "Top Luxury Agent 2023",
    "National Real Estate Excellence Award",
    "Most Innovative Marketing Strategy",
  ],
  properties: [
    {
      id: 1,
      address: "Luxury Villa, Juhu",
      neighborhood: "Mumbai, Maharashtra",
      price: 25000000,
      bedrooms: 4,
      bathrooms: 5,
      sqft: 6500,
      image:
        "https://images.pexels.com/photos/28578406/pexels-photo-28578406/free-photo-of-serene-landscape-with-lone-tree-under-blue-sky.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      coordinates: { lat: 19.0896, lng: 72.8245 },
      features: ["Sea View", "Private Pool", "Home Theater"],
    },
    {
      id: 2,
      address: "Penthouse, Golf Course Road",
      neighborhood: "Gurugram, Haryana",
      price: 35000000,
      bedrooms: 5,
      bathrooms: 6,
      sqft: 7200,
      image:
        "https://images.pexels.com/photos/1571458/pexels-photo-1571458.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      coordinates: { lat: 28.4595, lng: 77.0266 },
      features: ["Smart Home", "Gym", "Terrace Garden"],
    },
    {
      id: 3,
      address: "Penthouse, Golf Course Road",
      neighborhood: "Gurugram, Haryana",
      price: 35000000,
      bedrooms: 5,
      bathrooms: 6,
      sqft: 7200,
      image:
        "https://images.pexels.com/photos/1571458/pexels-photo-1571458.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      coordinates: { lat: 28.4595, lng: 77.0266 },
      features: ["Smart Home", "Gym", "Terrace Garden"],
    },
    {
      id: 4,
      address: "Penthouse, Golf Course Road",
      neighborhood: "Gurugram, Haryana",
      price: 35000000,
      bedrooms: 5,
      bathrooms: 6,
      sqft: 7200,
      image:
        "https://images.pexels.com/photos/1571458/pexels-photo-1571458.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      coordinates: { lat: 28.4595, lng: 77.0266 },
      features: ["Smart Home", "Gym", "Terrace Garden"],
    },
    {
      id: 5,
      address: "Penthouse, Golf Course Road",
      neighborhood: "Gurugram, Haryana",
      price: 35000000,
      bedrooms: 5,
      bathrooms: 6,
      sqft: 7200,
      image:
        "https://images.pexels.com/photos/1571458/pexels-photo-1571458.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      coordinates: { lat: 28.4595, lng: 77.0266 },
      features: ["Smart Home", "Gym", "Terrace Garden"],
    },
    {
      id: 6,
      address: "Penthouse, Golf Course Road",
      neighborhood: "Gurugram, Haryana",
      price: 35000000,
      bedrooms: 5,
      bathrooms: 6,
      sqft: 7200,
      image:
        "https://images.pexels.com/photos/1571458/pexels-photo-1571458.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      coordinates: { lat: 28.4595, lng: 77.0266 },
      features: ["Smart Home", "Gym", "Terrace Garden"],
    },
    {
      id: 7,
      address: "Penthouse, Golf Course Road",
      neighborhood: "Gurugram, Haryana",
      price: 35000000,
      bedrooms: 5,
      bathrooms: 6,
      sqft: 7200,
      image:
        "https://images.pexels.com/photos/1571458/pexels-photo-1571458.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      coordinates: { lat: 28.4595, lng: 77.0266 },
      features: ["Smart Home", "Gym", "Terrace Garden"],
    },
  ],
};

const PropertyCard = ({ property, onPropertySelect }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-200 flex flex-col lg:flex-row max-w-4xl mx-auto">
      {/* Image Section */}
      <div className="lg:w-1/2 relative h-40 lg:h-auto overflow-hidden">
        <div className="h-full w-full">
          <img
            src={property.image}
            alt={property.address}
            className="h-full w-full object-cover transform transition-transform duration-300 hover:scale-105"
          />
        </div>
        <div className="absolute top-3 left-3 bg-blue-600 text-white px-2 py-1 rounded-full text-xs font-semibold shadow-sm">
          ₹{property.price.toLocaleString()}
        </div>
      </div>

      {/* Details Section */}
      <div className="lg:w-1/2 p-3 flex flex-col justify-between space-y-2">
        {/* Header */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-lg font-bold text-gray-900">{property.address}</h3>
            <div className="flex items-center text-yellow-500">
              <Star size={16} fill="currentColor" className="mr-1" />
              <span className="font-bold text-sm">4.8</span>
            </div>
          </div>
          <p className="text-gray-500 text-sm mb-2">{property.neighborhood}</p>
        </div>

        {/* Features */}
        <div>
          <div className="grid grid-cols-3 gap-2 mb-3">
            <div className="flex flex-col items-center bg-gray-100 p-1 rounded-lg shadow-sm">
              <Bed size={18} className="text-blue-600 mb-0.5" />
              <span className="text-sm font-semibold">{property.bedrooms} BD</span>
            </div>
            <div className="flex flex-col items-center bg-gray-100 p-1 rounded-lg shadow-sm">
              <Bath size={18} className="text-blue-600 mb-0.5" />
              <span className="text-sm font-semibold">{property.bathrooms} BA</span>
            </div>
            <div className="flex flex-col items-center bg-gray-100 p-1 rounded-lg shadow-sm">
              <Ruler size={18} className="text-blue-600 mb-0.5" />
              <span className="text-sm font-semibold">{property.sqft} sq ft</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-1">
            {property.features.map((feature, index) => (
              <span
                key={index}
                className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-0.5 rounded-full flex items-center"
              >
                <CheckCircle size={12} className="mr-1" />
                {feature}
              </span>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center mt-2">
          <button
            onClick={() => onPropertySelect(property)}
            className="flex items-center bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 transition-all shadow-sm text-sm"
          >
            View Details
            <ArrowRight size={16} className="ml-2" />
          </button>
          <div className="flex items-center text-blue-600 text-xs">
            <Sparkles size={16} className="mr-1" />
            <span className="font-semibold">Premium Listing</span>
          </div>
        </div>
      </div>
    </div>
  );
};


const SingleAgent = () => {
  const [selectedProperty, setSelectedProperty] = useState(null);

  const handlePropertySelect = (property) => {
    setSelectedProperty(property);
  };

  const defaultCenter = {
    lat: 28.6139, // Latitude for New Delhi, India
    lng: 77.209, // Longitude for New Delhi, India
  };

  const mapContainerStyle = {
    width: "100%",
    height: "100%",
  };

  return (
    <div className="bg-gray-50 py-12">
      {/* Luxury Agent Profile */}
      <div className="bg-white container mx-auto rounded-lg shadow-sm border border-gray-200 p-4 sticky top-14 z-[10] transform transition-transform hover:scale-[1.02] hover:shadow-md">
        <div className="flex flex-col lg:flex-row items-center space-y-4 lg:space-y-0 lg:space-x-4">
          {/* Profile Image Section */}
          <div className="relative">
            <img
              src={agentData.avatar}
              alt={agentData.name}
              className="w-28 h-28 rounded-full border border-gray-300 object-cover shadow-sm transform transition-transform hover:scale-105"
            />
            <div className="absolute bottom-1 right-1 bg-gradient-to-br from-green-500 to-teal-500 text-white rounded-full p-2 shadow-sm hover:scale-110 transition-transform">
              <Award size={18} />
            </div>
          </div>

          {/* Details Section */}
          <div className="flex-1">
            <h1 className="text-xl font-semibold text-gray-800 flex items-center">
              {agentData.name}
              <Star
                size={20}
                fill="currentColor"
                className="text-yellow-500 ml-2 drop-shadow-sm transition-transform hover:scale-110"
              />
            </h1>
            <p className="text-xs text-gray-500 italic mb-2">
              {agentData.title}
            </p>

            {/* Contact Information */}
            <div className="flex flex-col md:flex-row md:space-x-3 mb-3">
              <div className="flex items-center text-gray-600 hover:text-blue-600 transition-colors space-x-1">
                <Phone className="text-blue-600" size={18} />
                <span className="text-xs">{agentData.phone}</span>
              </div>
              <div className="flex items-center text-gray-600 hover:text-blue-600 transition-colors space-x-1">
                <Mail className="text-blue-600" size={18} />
                <span className="text-xs">{agentData.email}</span>
              </div>
            </div>

            

            {/* Achievements */}
            <div className="flex flex-wrap gap-1">
              {agentData.achievements.map((achievement, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800 px-2 py-1 rounded-full flex items-center text-[10px] shadow-sm hover:shadow-md hover:scale-105 transition-transform"
                >
                  <CheckCircle size={14} className="mr-1 text-blue-600" />
                  {achievement}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto mt-2">
        {/* Two-Column Layout for Map and Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 ">
          {/* Map Section */}
          <div className="lg:col-span-1">
            <LoadScript googleMapsApiKey="AIzaSyBfdgoLME02eXTr7Xl3aVVe2Po2nognRM0">
              <GoogleMap
                mapContainerStyle={mapContainerStyle}
                center={
                  selectedProperty
                    ? {
                        lat: selectedProperty.coordinates.lat,
                        lng: selectedProperty.coordinates.lng,
                      }
                    : defaultCenter
                }
                zoom={14}
              >
                {agentData.properties.map((property) => (
                  <Marker
                    key={property.id}
                    position={{
                      lat: property.coordinates.lat,
                      lng: property.coordinates.lng,
                    }}
                    onClick={() => setSelectedProperty(property)}
                  />
                ))}
              </GoogleMap>
            </LoadScript>
          </div>

          {/* Property Cards Section */}
          <div className="lg:col-span-1 h-[70vh] overflow-y-auto">
            <div className="grid grid-cols-1 gap-2">
              {agentData.properties.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  onPropertySelect={handlePropertySelect}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default SingleAgent;
