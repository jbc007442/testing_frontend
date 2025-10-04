import React from "react";
import { MessageCircle, Bookmark, Bed, Bath, Maximize } from 'lucide-react';

const PropertyCard = ({ price, beds, baths, size, address, image }) => {
  return (
    <div className="group relative bg-white border-2 border-gray-100 rounded-2xl overflow-hidden shadow-xl transition-all duration-300 hover:shadow-2xl hover:border-gray-200 w-full max-w-md mx-auto">
      <div className="relative">
        <img 
          src={image} 
          alt={address} 
          className="h-56 w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute top-4 right-4 flex space-x-2">
          <button className="bg-white/80 p-2 rounded-full backdrop-blur-sm hover:bg-white/90 transition-all">
            <Bookmark className="text-gray-700 w-5 h-5" />
          </button>
        </div>
      </div>
      
      <div className="p-5">
        <h3 className="text-2xl font-bold text-gray-900 mb-3 truncate">{address}</h3>
        
        <div className="flex items-center justify-between mb-4">
          <p className="text-3xl font-extrabold text-[#00568b]">${price.toLocaleString()}</p>
          <div className="flex items-center space-x-4 text-gray-600">
            <div className="flex items-center space-x-1">
              <Bed className="w-5 h-5" />
              <span>{beds}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Bath className="w-5 h-5" />
              <span>{baths}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Maximize className="w-5 h-5" />
              <span>{size} m²</span>
            </div>
          </div>
        </div>
        
        <div className="flex space-x-3">
          <button className="flex-1 bg-[#00568b] text-white py-3 px-4 rounded-lg hover:bg-[#003d62] transition-colors flex items-center justify-center space-x-2">
            <MessageCircle className="w-5 h-5" />
            <span>Chat Agent</span>
          </button>
        </div>
      </div>
    </div>
  );
};

const PropertyList = () => {
  const properties = [
    {
      price: 360000,
      beds: 3,
      baths: 3,
      size: 102,
      address: "102 Willow Ln, Edmond, OK 73034",
      image:
        "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      price: 360000,
      beds: 3,
      baths: 3,
      size: 102,
      address: "103 Willow Ln, Edmond, OK 73034",
      image:
        "https://images.pexels.com/photos/87223/pexels-photo-87223.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      price: 360000,
      beds: 3,
      baths: 3,
      size: 102,
      address: "104 Willow Ln, Edmond, OK 73034",
      image:
        "https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      price: 360000,
      beds: 3,
      baths: 3,
      size: 102,
      address: "104 Willow Ln, Edmond, OK 73034",
      image:
        "https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      price: 360000,
      beds: 3,
      baths: 3,
      size: 102,
      address: "104 Willow Ln, Edmond, OK 73034",
      image:
        "https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      price: 360000,
      beds: 3,
      baths: 3,
      size: 102,
      address: "104 Willow Ln, Edmond, OK 73034",
      image:
        "https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      price: 360000,
      beds: 3,
      baths: 3,
      size: 102,
      address: "104 Willow Ln, Edmond, OK 73034",
      image:
        "https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      price: 360000,
      beds: 3,
      baths: 3,
      size: 102,
      address: "104 Willow Ln, Edmond, OK 73034",
      image:
        "https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      price: 360000,
      beds: 3,
      baths: 3,
      size: 102,
      address: "104 Willow Ln, Edmond, OK 73034",
      image:
        "https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    // Add more properties as needed
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2  gap-4 w-full md:w-1/2 mx-auto">
      {properties.map((property, idx) => (
        <PropertyCard key={idx} {...property} />
      ))}
    </div>
  );
};
export default PropertyList;
