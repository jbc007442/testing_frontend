import React, { useState, useEffect } from 'react';
import { Heart, Bed, Bath, Square } from 'lucide-react';

const PropertyList2 = () => {
  // Sample property data array with multiple images for carousel
  const properties = [
    {
      id: 1,
      images: [
        "https://images.pexels.com/photos/3288104/pexels-photo-3288104.png?auto=compress&cs=tinysrgb&w=800",
        "https://images.pexels.com/photos/2091166/pexels-photo-2091166.jpeg?auto=compress&cs=tinysrgb&w=800",
      ],
      price: "63 Lakhs",
      tag: "BY OWNER",
      description: "Embraced by nature, this house exudes timeless charm. Spacious rooms are bathed in sunlight, offering a serene sanctuary for cherished memories.",
      beds: 3,
      baths: 2,
      area: "1400 ft²",
      daysAgo: 3,
    },
    {
      id: 2,
      images: [
        "https://images.pexels.com/photos/1546168/pexels-photo-1546168.jpeg?auto=compress&cs=tinysrgb&w=800",
        "https://images.pexels.com/photos/1643384/pexels-photo-1643384.jpeg?auto=compress&cs=tinysrgb&w=800",
      ],
      price: "75 Lakhs",
      tag: "NEW LISTING",
      description: "Modern luxury meets comfortable living in this stunning property. Features high ceilings and premium finishes throughout.",
      beds: 4,
      baths: 3,
      area: "1800 ft²",
      daysAgo: 1,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 p-4">
      {properties.map((property) => (
        <div key={property.id} className="bg-white flex rounded-lg shadow-lg overflow-hidden">
          <div className="relative w-1/2">
            {/* Custom Carousel */}
            <Carousel images={property.images} />
            {/* Days ago badge */}
            <div className="absolute top-3 left-3 bg-white/90 px-3 py-1 rounded-full flex items-center gap-1">
              <div className="text-yellow-500">⚡</div>
              <span className="text-sm">{property.daysAgo} days ago</span>
            </div>
            {/* Wishlist button */}
            <button className="absolute top-3 right-3 p-2 rounded-full bg-white/90 hover:bg-white">
              <Heart className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          {/* Content */}
          <div className="p-4 w-1/2">
            {/* Price and tag */}
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xl font-semibold">₹ {property.price}</h3>
              <span className="text-xs px-2 py-1 bg-green-100 text-green-800 rounded">
                {property.tag}
              </span>
            </div>

            {/* Description */}
            <p className="text-gray-600 text-sm mb-4">
              {property.description}
            </p>

            {/* Property details */}
            <div className="flex items-center gap-4 text-gray-500 text-sm">
              <div className="flex items-center gap-1">
                <Bed className="w-4 h-4" />
                <span>{property.beds} Bed</span>
              </div>
              <div className="flex items-center gap-1">
                <Bath className="w-4 h-4" />
                <span>{property.baths} Bath</span>
              </div>
              <div className="flex items-center gap-1">
                <Square className="w-4 h-4" />
                <span>{property.area}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

// Carousel Component
const Carousel = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!isHovered) {
      const interval = setInterval(() => {
        goToNext();
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [currentIndex, isHovered]);
  return (
    <div
      className="relative h-48 w-full overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image */}
      <div
        className="transition-transform duration-500 ease-in-out h-full"
        style={{
          transform: `translateX(-${currentIndex * 100}%)`,
          display: 'flex',
        }}
      >
        {images.map((image, index) => (
          <img
            key={index}
            src={image}
            alt="Property"
            className="w-full h-full object-cover"
            style={{ minWidth: "100%" }}
          />
        ))}
      </div>
      {/* Dots */}
      <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {images.map((_, index) => (
          <div
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2 h-2 rounded-full ${index === currentIndex ? 'bg-gray-800' : 'bg-gray-300'}`}
          />
        ))}
      </div>
    </div>
  );
};

export default PropertyList2;
