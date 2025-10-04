import React, { useState, useRef } from "react";
import { List, Eye, GalleryVertical } from "lucide-react";

const properties = [
  {
    id: 1,
    image:
      "https://images.pexels.com/photos/126271/pexels-photo-126271.jpeg?auto=compress&cs=tinysrgb&w=800",
    tagline: "Urban Oasis - Life in the Heart of the City",
    title: "Metropolitan Haven",
    description: "Immerse yourself in the energy of the city.",
    price: "650,000 $",
  },
  {
    id: 2,
    image:
      "https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg?auto=compress&cs=tinysrgb&w=800",
    tagline: "Countryside Charm - Escape to Nature's Embrace",
    title: "Rustic Retreat Cottage",
    description: "Find tranquility in the countryside. ",
    price: "350,000 $",
  },
  {
    id: 3,
    image:
      "https://images.pexels.com/photos/280229/pexels-photo-280229.jpeg?auto=compress&cs=tinysrgb&w=800",
    tagline: "Coastal Escapes - Where Waves Beckon",
    title: "Seaside Serenity Villa",
    description: "Wake up to the soothing melody of waves. ",
    price: "1,250,000 $",
  },
  {
    id: 4,
    image:
      "https://images.pexels.com/photos/280229/pexels-photo-280229.jpeg?auto=compress&cs=tinysrgb&w=800",
    tagline: "Coastal Escapes - Where Waves Beckon",
    title: "Seaside Serenity Villa",
    description: "Wake up to the soothing melody of waves. ",
    price: "1,250,000 $",
  },
  {
    id: 5,
    image:
      "https://images.pexels.com/photos/280229/pexels-photo-280229.jpeg?auto=compress&cs=tinysrgb&w=800",
    tagline: "Coastal Escapes - Where Waves Beckon",
    title: "Seaside Serenity Villa",
    description: "Wake up to the soothing melody of waves. ",
    price: "1,250,000 $",
  },
  {
    id: 6,
    image:
      "https://images.pexels.com/photos/126271/pexels-photo-126271.jpeg?auto=compress&cs=tinysrgb&w=800",
    tagline: "Urban Oasis - Life in the Heart of the City",
    title: "Metropolitan Haven",
    description: "Immerse yourself in the energy of the city.",
    price: "650,000 $",
  },
  {
    id: 7,
    image:
      "https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg?auto=compress&cs=tinysrgb&w=800",
    tagline: "Countryside Charm - Escape to Nature's Embrace",
    title: "Rustic Retreat Cottage",
    description: "Find tranquility in the countryside. ",
    price: "350,000 $",
  },
  {
    id: 8,
    image:
      "https://images.pexels.com/photos/280229/pexels-photo-280229.jpeg?auto=compress&cs=tinysrgb&w=800",
    tagline: "Coastal Escapes - Where Waves Beckon",
    title: "Seaside Serenity Villa",
    description: "Wake up to the soothing melody of waves. ",
    price: "1,250,000 $",
  },
  {
    id: 9,
    image:
      "https://images.pexels.com/photos/126271/pexels-photo-126271.jpeg?auto=compress&cs=tinysrgb&w=800",
    tagline: "Urban Oasis - Life in the Heart of the City",
    title: "Metropolitan Haven",
    description: "Immerse yourself in the energy of the city.",
    price: "650,000 $",
  },
  {
    id: 10,
    image:
      "https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg?auto=compress&cs=tinysrgb&w=800",
    tagline: "Countryside Charm - Escape to Nature's Embrace",
    title: "Rustic Retreat Cottage",
    description: "Find tranquility in the countryside. ",
    price: "350,000 $",
  },
  {
    id: 11,
    image:
      "https://images.pexels.com/photos/280229/pexels-photo-280229.jpeg?auto=compress&cs=tinysrgb&w=800",
    tagline: "Coastal Escapes - Where Waves Beckon",
    title: "Seaside Serenity Villa",
    description: "Wake up to the soothing melody of waves. ",
    price: "1,250,000 $",
  },
  {
    id: 12,
    image:
      "https://images.pexels.com/photos/280229/pexels-photo-280229.jpeg?auto=compress&cs=tinysrgb&w=800",
    tagline: "Coastal Escapes - Where Waves Beckon",
    title: "Seaside Serenity Villa",
    description: "Wake up to the soothing melody of waves. ",
    price: "1,250,000 $",
  },
  {
    id: 13,
    image:
      "https://images.pexels.com/photos/126271/pexels-photo-126271.jpeg?auto=compress&cs=tinysrgb&w=800",
    tagline: "Urban Oasis - Life in the Heart of the City",
    title: "Metropolitan Haven",
    description: "Immerse yourself in the energy of the city.",
    price: "650,000 $",
  },
  {
    id: 14,
    image:
      "https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg?auto=compress&cs=tinysrgb&w=800",
    tagline: "Countryside Charm - Escape to Nature's Embrace",
    title: "Rustic Retreat Cottage",
    description: "Find tranquility in the countryside. ",
    price: "350,000 $",
  },
];

const PropertyCardDefault = ({ property }) => {
  return (
    <div className="relative bg-gradient-to-b from-[#01375b] to-[#014a76] rounded-2xl overflow-hidden flex flex-col gap-5 sm:gap-6 transition-transform transform hover:scale-105 duration-300 shadow-xl hover:shadow-2xl">
      {/* Image Section */}
      <div className="relative h-48 sm:h-60 overflow-hidden rounded-t-2xl">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover transition-transform ease-in-out transform hover:scale-110 duration-700"
        />
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
          <p className="text-white text-xs sm:text-sm font-semibold line-clamp-2">
            {property.tagline}
          </p>
        </div>
      </div>

      {/* Content Section */}
      <div className="flex flex-col gap-3 sm:gap-4 p-5 sm:p-6">
        <h2 className="text-white text-xl sm:text-2xl font-extrabold leading-tight line-clamp-2">
          {property.title}
        </h2>
        <p className="text-gray-300 text-sm sm:text-base line-clamp-2">
          {property.description}
        </p>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mt-3">
          <div className="flex items-center gap-2">
            <p className="text-white font-semibold text-lg sm:text-xl">
              {property.price}
            </p>
          </div>
          <button className="w-full sm:w-auto bg-[#7C3AED] hover:bg-[#6D28D9] text-white px-5 py-3 text-sm sm:text-base rounded-lg transition-all duration-300 ease-in-out flex items-center gap-2">
            <Eye size={20} />
            <span className="hidden sm:block">View</span>
          </button>
        </div>
      </div>
    </div>
  );
};

const PropertyCardSideBySide = ({ property }) => {
  return (
    <div className="relative bg-[#01375b] rounded-2xl overflow-hidden flex sm:flex-row flex-col transition-all duration-500 transform hover:scale-105 hover:shadow-2xl group">
      {/* Image Section */}
      <div className="relative sm:w-1/2 h-64 sm:h-auto overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-30 transition-all duration-500"></div>
      </div>

      {/* Content Section */}
      <div className="sm:w-1/2 flex flex-col justify-between p-5 space-y-3">
        {/* Title and Description */}
        <div>
          <h2 className="text-white text-lg font-semibold tracking-wider mb-2 line-clamp-1 transform transition-transform group-hover:translate-x-2">
            {property.title}
          </h2>
          <p className="text-gray-300 text-xs sm:text-sm tracking-wide line-clamp-2 mb-4">
            {property.description}
          </p>
        </div>

        {/* Price and Action */}
        <div className="flex flex-col sm:flex-row justify-between items-center space-y-3 sm:space-y-0">
          <div className="flex items-center space-x-2">
            <span className="text-white text-base sm:text-lg font-bold tracking-wider">
              {property.price}
            </span>
          </div>

          <button className="w-full sm:w-auto px-5 py-2 bg-[#7C3AED] hover:bg-[#6D28D9] text-white rounded flex items-center justify-center space-x-2 transition-all duration-300 transform hover:scale-105">
            <Eye size={16} />
            <span className="text-xs sm:text-sm">View</span>
          </button>
        </div>
      </div>
    </div>
  );
};

const HomeProperty = () => {
  const [isCarousel, setIsCarousel] = useState(false); // Toggle between list/grid and carousel
  const propertyListRef = useRef(null); // Reference to the property list container

  // Toggle Between List/Grid and Carousel
  const toggleView = () => setIsCarousel((prev) => !prev);

  return (
    <div
      className={`relative w-full px-4 sm:px-6 py-4 sm:py-12 bg-gradient-to-br from-gray-50 to-gray-100`}
    >
      <div className="w-full mx-auto rounded-2xl p-6 bg-white transition-all duration-300 ease-in-out border border-gray-100 shadow-lg">
        <div className="flex flex-col sm:flex-row justify-between items-center sm:items-start border-b-2 border-gray-100 pb-6 mb-8">
          <div className="mb-6 sm:mb-0">
            <h2 className="font-bold text-4xl sm:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-400 leading-tight">
              Latest Properties
            </h2>
          </div>

          {/* Single Toggle Button */}
          <div className="flex items-center gap-4">
            <button
              onClick={toggleView}
              className="relative group transition-all duration-500 ease-in-out transform hover:scale-105 focus:outline-none"
              aria-label="Toggle View"
            >
              {/* Button Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-white via-gray-100 to-gray-200 opacity-100 group-hover:opacity-90 rounded-full shadow-xl transition-all duration-500 blur-sm group-hover:blur-md"></div>

              {/* Button Border Gradient */}
              <div className="absolute inset-[2px] bg-gradient-to-br from-gray-200 via-white to-gray-300 rounded-full opacity-70 group-hover:opacity-100 transition-all duration-500"></div>

              {/* Icon Container */}
              <div className="relative z-10 flex items-center justify-center w-12 h-12 rounded-full">
                {isCarousel ? (
                  <List className="w-6 h-6 text-gray-700 group-hover:text-indigo-600 transition-colors duration-300 transform group-hover:scale-110" />
                ) : (
                  <GalleryVertical className="w-6 h-6 text-gray-700 group-hover:text-indigo-600 transition-colors duration-300 transform group-hover:scale-110" />
                )}
              </div>

              {/* Hover Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-200 to-purple-200 rounded-full opacity-0 group-hover:opacity-30 transition-all duration-500 blur-lg"></div>
            </button>
          </div>
        </div>

        {/* Property List */}
        <div
          ref={propertyListRef}
          className="overflow-y-auto max-h-[calc(100vh-200px)] rounded-xl hide-scrollbar"
        >
          {isCarousel ? (
            // Carousel View with PropertyCardDefault
            <div className="flex overflow-x-auto gap-4 sm:gap-6 md:gap-8 lg:gap-10 bg-gray-50 px-4 py-6 rounded-xl hide-scrollbar">
              {properties.map((property) => (
                <div
                  key={property.id}
                  className="flex-shrink-0 w-full sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/5"
                >
                  <PropertyCardDefault property={property} />
                </div>
              ))}
            </div>
          ) : (
            // List/Grid View with PropertyCardSideBySide
            <div
              className={`grid grid-cols-1 md:grid-cols-2 bg-gray-50 p-6 rounded-xl lg:grid-cols-3 gap-6 transition-all duration-500 ease-in-out`}
            >
              {properties.map((property) => (
                <div key={property.id} className="transform transition-all">
                  <PropertyCardSideBySide property={property} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HomeProperty;
