import React, { useState, useEffect, memo, useRef } from "react";
import { useParams } from "react-router-dom";
import {
  MapPin,
  Bed,
  Bath,
  Heart,
  Star,
  FileText,
  Search,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  Share2,
  Square,
  DollarSign,
  Building,
  RotateCcw,
  Info,
  LayoutList,
  Sun,
  Moon,
  Compass,
} from "lucide-react";
import {
  GoogleMap,
  useJsApiLoader,
  Marker,
  InfoWindow,
} from "@react-google-maps/api";

const containerStyle = {
  width: "100%",
  height: "100%",
};
const libraries = ["places", "maps"];

const defaultCenter = {
  lat: 28.6139, // Latitude for New Delhi (or any default location)
  lng: 77.209, // Longitude for New Delhi
};

const PropertyMap = memo(
  ({ properties, selectedPropertyId, handleMarkerClick }) => {
    const { isLoaded, loadError } = useJsApiLoader({
      googleMapsApiKey: "AIzaSyBfdgoLME02eXTr7Xl3aVVe2Po2nognRM0",
      libraries,
    });

    const mapRef = useRef(null);
    const markers = useRef({});
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [searchQuery, setSearchQuery] = useState(""); // New state for search query
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    const lightModeStyle = [
      { elementType: "geometry", stylers: [{ color: "#f5f5f5" }] },
      { elementType: "labels.text.stroke", stylers: [{ color: "#ffffff" }] },
      { elementType: "labels.text.fill", stylers: [{ color: "#333333" }] },
      {
        featureType: "water",
        elementType: "geometry",
        stylers: [{ color: "#c8d7e1" }],
      },
      {
        featureType: "poi",
        elementType: "geometry.fill",
        stylers: [{ color: "#e5e5e5" }],
      },
      {
        featureType: "road",
        elementType: "geometry",
        stylers: [{ color: "#ffffff" }],
      },
      {
        featureType: "road",
        elementType: "labels.text.fill",
        stylers: [{ color: "#666666" }],
      },
    ];

    const darkModeStyle = [
      { elementType: "geometry", stylers: [{ color: "#2c2c2c" }] },
      { elementType: "labels.text.stroke", stylers: [{ color: "#000000" }] },
      { elementType: "labels.text.fill", stylers: [{ color: "#f1f1f1" }] },
      {
        featureType: "water",
        elementType: "geometry",
        stylers: [{ color: "#25282b" }],
      },
      {
        featureType: "poi",
        elementType: "geometry.fill",
        stylers: [{ color: "#374151" }],
      },
      {
        featureType: "road",
        elementType: "geometry",
        stylers: [{ color: "#4b5563" }],
      },
      {
        featureType: "road",
        elementType: "labels.text.fill",
        stylers: [{ color: "#f9fafb" }],
      },
    ];

    const defaultCenter = { lat: 28.6139, lng: 77.209 };

    useEffect(() => {
      if (!isLoaded || !mapRef.current) return;

      if (!mapRef.current.map) {
        mapRef.current.map = new google.maps.Map(mapRef.current, {
          center: defaultCenter,
          zoom: 1,
          gestureHandling: "greedy",
          styles: isDarkMode ? darkModeStyle : lightModeStyle,
        });
      }

      const map = mapRef.current.map;
      map.setOptions({ styles: isDarkMode ? darkModeStyle : lightModeStyle });

      // Add or update markers
      properties
        ?.filter((item) => item?.iscomplete && item?.statuss)
        .forEach((property) => {
          const position = {
            lat: parseFloat(property.latitude) || defaultCenter.lat,
            lng: parseFloat(property.longitude) || defaultCenter.lng,
          };

          if (!markers.current[property._id]) {
            const marker = new google.maps.Marker({
              position,
              map,
              title: property.propertyname,
              icon:
                property._id === selectedPropertyId
                  ? "http://maps.google.com/mapfiles/ms/icons/blue-dot.png"
                  : "",
            });

            marker.addListener("click", () => handleMarkerClick(property));
            markers.current[property._id] = marker;
          } else {
            markers.current[property._id].setIcon(
              property._id === selectedPropertyId
                ? "http://maps.google.com/mapfiles/ms/icons/blue-dot.png"
                : ""
            );
          }
        });

      Object.keys(markers.current).forEach((id) => {
        if (!properties.find((property) => property._id === id)) {
          markers.current[id].setMap(null);
          delete markers.current[id];
        }
      });
    }, [isLoaded, properties, selectedPropertyId, isDarkMode]);

    const handleSearch = () => {
      if (!searchQuery || !mapRef.current?.map) return;

      const geocoder = new google.maps.Geocoder();
      geocoder.geocode({ address: searchQuery }, (results, status) => {
        if (status === "OK" && results[0]) {
          const map = mapRef.current.map;
          const location = results[0].geometry.location;
          map.setCenter(location);
          map.setZoom(14);
        } else {
          alert("Location not found!");
        }
      });
    };

    if (loadError) {
      return (
        <div className="flex items-center justify-center h-screen bg-gradient-to-br from-red-500 to-pink-500 rounded-xl">
          <div className="bg-white/90 backdrop-blur-md px-8 py-6 rounded-2xl shadow-xl">
            <p className="text-red-600 font-medium text-lg">
              Failed to load the map.
            </p>
          </div>
        </div>
      );
    }

    if (!isLoaded) {
      return (
        <div className="flex items-center justify-center h-screen bg-gradient-to-r from-violet-500 to-indigo-500 rounded-xl">
          <div className="flex flex-col items-center bg-white/90 backdrop-blur-md rounded-2xl shadow-xl">
            <div className="animate-spin h-16 w-16 border-4 border-violet-500 rounded-full border-t-transparent shadow-lg"></div>
            <p className="mt-6 text-violet-600 font-medium text-lg">
              Loading map...
            </p>
          </div>
        </div>
      );
    }

    return (
      <div className="relative w-full h-screen bg-gradient-to-br from-violet-100 via-blue-100 to-cyan-100">
        {/* Top Sidebar */}
        <div
          className={`absolute top-0 left-0 w-full bg-white shadow-xl transition-all duration-300 ${
            isSidebarOpen ? "h-64" : "h-16"
          }`}
        >
          <div className="flex flex-col h-full">
            {/* Sidebar Header */}
            <div className="flex items-center justify-between px-4 py-2 border-b">
              <h2
                className={`text-lg font-semibold text-gray-800 ${
                  isSidebarOpen ? "block" : "hidden"
                }`}
              >
                Controls
              </h2>
              <button
                onClick={() => setIsSidebarOpen((prev) => !prev)}
                className="p-2 rounded-full hover:bg-gray-100 transition"
              >
                {isSidebarOpen ? (
                  <ChevronUp size={20} />
                ) : (
                  <ChevronDown size={20} />
                )}
              </button>
            </div>

            {/* Sidebar Content */}
            <div
              className={`flex-1 px-4 py-3 space-y-6 ${
                isSidebarOpen ? "block" : "hidden"
              }`}
            >
              {/* Reset View Button */}
              <button
                className="w-full flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg shadow-md hover:from-blue-600 hover:to-purple-600 transition"
                onClick={() => {
                  const map = mapRef.current.map;
                  map.setCenter(defaultCenter);
                  map.setZoom(4);
                }}
              >
                Reset View
              </button>

              {/* Dark Mode Toggle */}
              <button
                onClick={() => setIsDarkMode((prev) => !prev)}
                className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-white text-gray-700 rounded-lg shadow-md hover:bg-gray-100 transition"
              >
                {isDarkMode ? (
                  <Sun size={20} className="text-yellow-500" />
                ) : (
                  <Moon size={20} className="text-gray-800" />
                )}
              </button>

              {/* Search Input */}
              <div className="flex items-center bg-gray-100 rounded-full shadow-md overflow-hidden">
                <input
                  type="text"
                  placeholder="Search location"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 px-4 py-2 text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  onClick={handleSearch}
                  className="flex items-center justify-center px-6 py-2 bg-blue-500 text-white hover:bg-blue-600 transition"
                >
                  <Search size={20} />
                </button>
              </div>

              {/* Map Legend */}
              <div className="space-y-3">
                <h3 className="text-sm font-medium text-gray-700">
                  Map Legend
                </h3>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-500 to-violet-500"></div>
                  <span className="text-sm text-gray-600">
                    Selected Property
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-gradient-to-r from-orange-500 to-amber-500"></div>
                  <span className="text-sm text-gray-600">
                    Available Property
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Map Container */}
        <div
          ref={mapRef}
          className={`absolute left-0 w-full transition-all duration-300 ${
            isSidebarOpen
              ? "top-64 h-[calc(100%-16rem)]"
              : "top-16 h-[calc(100%-4rem)]"
          } bg-gradient-to-br from-violet-200 via-blue-200 to-cyan-200`}
        ></div>
      </div>
    );
  }
);

const PropertyData = () => {
  const { slug } = useParams();
  const [showMap, setShowMap] = useState(false); // Toggle map view
  const [favorites, setFavorites] = useState(new Set());
  const [animateCards, setAnimateCards] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8; // Number of properties per page

  const [filters, setFilters] = useState({
    minPrice: "",
    maxPrice: "",
    location: "",
    type: "",
    beds: "",
    baths: "",
  });

  const properties = [
    {
      _id: "1",
      latitude: 28.7041,
      longitude: 77.1025,
      iscomplete: true,
      statuss: true,
      propertyname: "Luxury Apartment",
      city: "Delhi",
      slug: "luxury-apartment",
      images: [
        "https://images.pexels.com/photos/358810/pexels-photo-358810.jpeg",
      ],
      minprice: 5000000,
      maxprice: 8000000,
      maplocation: "Connaught Place, Delhi",
      name: "Skyline Penthouse",
      location: "Noida, Maharashtra",
      price: 12500000,
      beds: 5,
      baths: 6,
      sqft: 8500,
      type: "Luxury Penthouse",
      features: ["Private Pool", "Sea View", "Smart Home", "Home Theater"],
      yearBuilt: 2024,
      rating: 5.0,
      image:
        "https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg",
    },
    {
      _id: "2",
      latitude: 28.5355,
      longitude: 77.391,
      iscomplete: true,
      statuss: true,
      propertyname: "Modern Villa",
      city: "Noida",
      slug: "modern-villa",
      images: [
        "https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg",
      ],
      minprice: 15000000,
      maxprice: 20000000,
      maplocation: "Sector 44, Noida",
      name: "Palatial Villa",
      location: "Gurgoan, Karnataka",
      price: 9500000,
      beds: 4,
      baths: 5,
      sqft: 7200,
      type: "Luxury Villa",
      features: ["Private Garden", "Infinity Pool", "Modern Interiors"],
      yearBuilt: 2023,
      rating: 4.9,
      image: "https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg",
    },
    {
      _id: "3",
      latitude: 26.9124,
      longitude: 75.7873,
      iscomplete: true,
      statuss: true,
      propertyname: "Heritage Mansion",
      city: "Jaipur",
      slug: "heritage-mansion",
      images: [
        "https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg",
      ],
      minprice: 10500000,
      maxprice: 15000000,
      maplocation: "Amer Fort, Jaipur",
      name: "Heritage Mansion",
      location: "Jaipur, Rajasthan",
      price: 10500000,
      beds: 6,
      baths: 7,
      sqft: 9800,
      type: "Luxury Mansion",
      features: ["Heritage Design", "Private Courtyard", "Luxury Spa"],
      yearBuilt: 2022,
      rating: 5.0,
      image:
        "https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg",
    },
    {
      _id: "4",
      latitude: 31.1048,
      longitude: 77.1734,
      iscomplete: true,
      statuss: true,
      propertyname: "Hilltop Estate",
      city: "Shimla",
      slug: "hilltop-estate",
      images: [
        "https://images.pexels.com/photos/374132/pexels-photo-374132.jpeg",
      ],
      minprice: 8000000,
      maxprice: 12000000,
      maplocation: "Mall Road, Shimla",
      name: "Hilltop Estate",
      location: "Shimla, Himachal Pradesh",
      price: 8000000,
      beds: 3,
      baths: 4,
      sqft: 6000,
      type: "Luxury Chalet",
      features: ["Mountain Views", "Fireplace", "Hot Tub"],
      yearBuilt: 2021,
      rating: 4.8,
      image: "https://images.pexels.com/photos/374132/pexels-photo-374132.jpeg",
    },
    {
      _id: "5",
      latitude: 11.934,
      longitude: 79.8333,
      iscomplete: true,
      statuss: true,
      propertyname: "Ocean Breeze Bungalow",
      city: "Pondicherry",
      slug: "ocean-breeze-bungalow",
      images: [
        "https://images.pexels.com/photos/221455/pexels-photo-221455.jpeg",
      ],
      minprice: 7000000,
      maxprice: 9000000,
      maplocation: "White Town, Pondicherry",
      name: "Ocean Breeze Bungalow",
      location: "Pondicherry",
      price: 7000000,
      beds: 4,
      baths: 5,
      sqft: 5400,
      type: "Luxury Bungalow",
      features: ["Beachfront Access", "Private Pool", "Open Deck"],
      yearBuilt: 2020,
      rating: 4.7,
      image: "https://images.pexels.com/photos/221455/pexels-photo-221455.jpeg",
    },
    {
      _id: "6",
      latitude: 12.9716,
      longitude: 77.5946,
      iscomplete: true,
      statuss: true,
      propertyname: "Urban Loft",
      city: "Bangalore",
      slug: "urban-loft",
      images: [
        "https://images.pexels.com/photos/358810/pexels-photo-358810.jpeg",
      ],
      minprice: 6800000,
      maxprice: 8500000,
      maplocation: "MG Road, Bangalore",
      name: "Urban Loft",
      location: "Delhi",
      price: 6800000,
      beds: 3,
      baths: 3,
      sqft: 4200,
      type: "Luxury Loft",
      features: ["Modern Design", "City Views", "Private Balcony"],
      yearBuilt: 2019,
      rating: 4.5,
      image: "https://images.pexels.com/photos/358810/pexels-photo-358810.jpeg",
    },
    {
      _id: "7",
      latitude: 24.5854,
      longitude: 73.7125,
      iscomplete: true,
      statuss: true,
      propertyname: "Royal Palace",
      city: "Udaipur",
      slug: "royal-palace",
      images: [
        "https://images.pexels.com/photos/206172/pexels-photo-206172.jpeg",
      ],
      minprice: 12000000,
      maxprice: 15000000,
      maplocation: "Lake Pichola, Udaipur",
      name: "Royal Palace",
      location: "Udaipur, Rajasthan",
      price: 12000000,
      beds: 7,
      baths: 9,
      sqft: 15000,
      type: "Heritage Palace",
      features: ["Lakefront View", "Private Boathouse", "Luxury Decor"],
      yearBuilt: 2024,
      rating: 5.0,
      image: "https://images.pexels.com/photos/206172/pexels-photo-206172.jpeg",
    },
    {
      _id: "8",
      latitude: 11.6074,
      longitude: 76.082,
      iscomplete: true,
      statuss: true,
      propertyname: "Forest Retreat",
      city: "Wayanad",
      slug: "forest-retreat",
      images: [
        "https://images.pexels.com/photos/462135/pexels-photo-462135.jpeg",
      ],
      minprice: 7500000,
      maxprice: 10000000,
      maplocation: "Meenangadi, Wayanad",
      name: "Forest Retreat",
      location: "Wayanad, Kerala",
      price: 7500000,
      beds: 4,
      baths: 4,
      sqft: 5800,
      type: "Luxury Retreat",
      features: ["Rainforest Views", "Infinity Pool", "Privacy"],
      yearBuilt: 2022,
      rating: 4.8,
      image: "https://images.pexels.com/photos/462135/pexels-photo-462135.jpeg",
    },
    {
      _id: "9",
      latitude: 22.5726,
      longitude: 88.3639,
      iscomplete: true,
      statuss: true,
      propertyname: "Highrise Apartment",
      city: "Kolkata",
      slug: "highrise-apartment",
      images: [
        "https://images.pexels.com/photos/2138121/pexels-photo-2138121.jpeg",
      ],
      minprice: 5600000,
      maxprice: 8000000,
      maplocation: "Salt Lake, Kolkata",
      name: "Highrise Apartment",
      location: "Kolkata, West Bengal",
      price: 5600000,
      beds: 3,
      baths: 3,
      sqft: 3800,
      type: "Luxury Apartment",
      features: ["City Skyline", "Rooftop Garden", "24/7 Concierge"],
      yearBuilt: 2023,
      rating: 4.6,
      image:
        "https://images.pexels.com/photos/2138121/pexels-photo-2138121.jpeg",
    },
    {
      _id: "10",
      latitude: 15.2993,
      longitude: 74.124,
      iscomplete: true,
      statuss: true,
      propertyname: "Beachside Villa",
      city: "Goa",
      slug: "beachside-villa",
      images: [
        "https://images.pexels.com/photos/2102586/pexels-photo-2102586.jpeg",
      ],
      minprice: 9500000,
      maxprice: 12000000,
      maplocation: "Calangute Beach, Goa",
      name: "Beachside Villa",
      location: "Goa",
      price: 9500000,
      beds: 5,
      baths: 6,
      sqft: 6400,
      type: "Luxury Villa",
      features: ["Ocean Views", "Private Garden", "Modern Interiors"],
      yearBuilt: 2023,
      rating: 4.9,
      image:
        "https://images.pexels.com/photos/2102586/pexels-photo-2102586.jpeg",
    },
    {
      _id: "11",
      latitude: 30.0869,
      longitude: 79.2876,
      iscomplete: true,
      statuss: true,
      propertyname: "Riverfront Estate",
      city: "Rishikesh",
      slug: "riverfront-estate",
      images: [
        "https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg",
      ],
      minprice: 7000000,
      maxprice: 10000000,
      maplocation: "Laxman Jhula, Rishikesh",
      name: "Riverfront Estate",
      location: "Rishikesh, Uttarakhand",
      price: 7000000,
      beds: 4,
      baths: 5,
      sqft: 5200,
      type: "Luxury Estate",
      features: ["River Views", "Outdoor Patio", "Meditation Deck"],
      yearBuilt: 2021,
      rating: 4.7,
      image: "https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg",
    },
    {
      _id: "12",
      latitude: 17.385,
      longitude: 78.4867,
      iscomplete: true,
      statuss: true,
      propertyname: "City Center Penthouse",
      city: "Hyderabad",
      slug: "city-center-penthouse",
      images: [
        "https://images.pexels.com/photos/374132/pexels-photo-374132.jpeg",
      ],
      minprice: 8000000,
      maxprice: 12000000,
      maplocation: "Banjara Hills, Hyderabad",
      name: "City Center Penthouse",
      location: "Hyderabad, Telangana",
      price: 8000000,
      beds: 4,
      baths: 5,
      sqft: 5400,
      type: "Luxury Penthouse",
      features: ["City Views", "Rooftop Pool", "Smart Home Features"],
      yearBuilt: 2020,
      rating: 4.8,
      image: "https://images.pexels.com/photos/374132/pexels-photo-374132.jpeg",
    },
    {
      _id: "13",
      latitude: 23.2599,
      longitude: 77.4126,
      iscomplete: true,
      statuss: true,
      propertyname: "Lakeview Mansion",
      city: "Bhopal",
      slug: "lakeview-mansion",
      images: [
        "https://images.pexels.com/photos/206172/pexels-photo-206172.jpeg",
      ],
      minprice: 11000000,
      maxprice: 15000000,
      maplocation: "Upper Lake, Bhopal",
      name: "Lakeview Mansion",
      location: "Bhopal, Madhya Pradesh",
      price: 11000000,
      beds: 6,
      baths: 7,
      sqft: 8800,
      type: "Luxury Mansion",
      features: ["Lakefront Access", "Private Pier", "Modern Design"],
      yearBuilt: 2024,
      rating: 5.0,
      image: "https://images.pexels.com/photos/206172/pexels-photo-206172.jpeg",
    },
    {
      _id: "14",
      latitude: 32.2432,
      longitude: 77.1892,
      iscomplete: true,
      statuss: true,
      propertyname: "Mountain View Villa",
      city: "Manali",
      slug: "mountain-view-villa",
      images: [
        "https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg",
      ],
      minprice: 9200000,
      maxprice: 12000000,
      maplocation: "Solang Valley, Manali",
      name: "Mountain View Villa",
      location: "Manali, Himachal Pradesh",
      price: 9200000,
      beds: 5,
      baths: 5,
      sqft: 7200,
      type: "Luxury Villa",
      features: ["Panoramic Views", "Fireplace", "Modern Interiors"],
      yearBuilt: 2022,
      rating: 4.9,
      image:
        "https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg",
    },
    {
      _id: "15",
      latitude: 26.2389,
      longitude: 73.0243,
      iscomplete: true,
      statuss: true,
      propertyname: "Royal Heritage Haveli",
      city: "Jodhpur",
      slug: "royal-heritage-haveli",
      images: [
        "https://images.pexels.com/photos/221455/pexels-photo-221455.jpeg",
      ],
      minprice: 13500000,
      maxprice: 18000000,
      maplocation: "Umaid Bhawan, Jodhpur",
      name: "Royal Heritage Haveli",
      location: "Jodhpur, Rajasthan",
      price: 13500000,
      beds: 8,
      baths: 9,
      sqft: 14000,
      type: "Heritage Haveli",
      features: ["Courtyards", "Private Garden", "Intricate Architecture"],
      yearBuilt: 2018,
      rating: 4.8,
      image: "https://images.pexels.com/photos/221455/pexels-photo-221455.jpeg",
    },
    {
      _id: "16",
      latitude: 23.0225,
      longitude: 72.5714,
      iscomplete: true,
      statuss: true,
      propertyname: "Cityscape Loft",
      city: "Ahmedabad",
      slug: "cityscape-loft",
      images: [
        "https://images.pexels.com/photos/358810/pexels-photo-358810.jpeg",
      ],
      minprice: 6200000,
      maxprice: 8500000,
      maplocation: "SG Highway, Ahmedabad",
      name: "Cityscape Loft",
      location: "Ahmedabad, Gujarat",
      price: 6200000,
      beds: 3,
      baths: 3,
      sqft: 3600,
      type: "Luxury Loft",
      features: ["Exposed Brick", "Modern Kitchen", "City Views"],
      yearBuilt: 2019,
      rating: 4.5,
      image: "https://images.pexels.com/photos/358810/pexels-photo-358810.jpeg",
    },
    {
      _id: "17",
      latitude: 26.8467,
      longitude: 80.9462,
      iscomplete: true,
      statuss: true,
      propertyname: "Garden Estate",
      city: "Lucknow",
      slug: "garden-estate",
      images: [
        "https://images.pexels.com/photos/462135/pexels-photo-462135.jpeg",
      ],
      minprice: 8500000,
      maxprice: 11000000,
      maplocation: "Gomti Nagar, Lucknow",
      name: "Garden Estate",
      location: "Lucknow, Uttar Pradesh",
      price: 8500000,
      beds: 5,
      baths: 6,
      sqft: 7800,
      type: "Luxury Estate",
      features: ["Private Garden", "Infinity Pool", "Luxury Finishes"],
      yearBuilt: 2021,
      rating: 4.8,
      image: "https://images.pexels.com/photos/462135/pexels-photo-462135.jpeg",
    },
    {
      _id: "18",
      latitude: 25.3176,
      longitude: 82.9739,
      iscomplete: true,
      statuss: true,
      propertyname: "The Grand Palace",
      city: "Varanasi",
      slug: "the-grand-palace",
      images: [
        "https://images.pexels.com/photos/2102586/pexels-photo-2102586.jpeg",
      ],
      minprice: 15000000,
      maxprice: 20000000,
      maplocation: "Dashashwamedh Ghat, Varanasi",
      name: "The Grand Palace",
      location: "Varanasi, Uttar Pradesh",
      price: 15000000,
      beds: 7,
      baths: 8,
      sqft: 13000,
      type: "Heritage Palace",
      features: ["Riverfront View", "Private Temple", "Antique Decor"],
      yearBuilt: 2015,
      rating: 5.0,
      image:
        "https://images.pexels.com/photos/2102586/pexels-photo-2102586.jpeg",
    },
    {
      _id: "19",
      latitude: 21.1458,
      longitude: 79.0882,
      iscomplete: true,
      statuss: true,
      propertyname: "Modern Villa",
      city: "Nagpur",
      slug: "modern-villa",
      images: [
        "https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg",
      ],
      minprice: 7600000,
      maxprice: 10000000,
      maplocation: "Civil Lines, Nagpur",
      name: "Modern Villa",
      location: "Nagpur, Maharashtra",
      price: 7600000,
      beds: 4,
      baths: 4,
      sqft: 5200,
      type: "Luxury Villa",
      features: ["Garden View", "Rooftop Access", "Smart Features"],
      yearBuilt: 2020,
      rating: 4.7,
      image: "https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg",
    },
    {
      _id: "20",
      latitude: 9.9312,
      longitude: 76.2673,
      iscomplete: true,
      statuss: true,
      propertyname: "Waterfront Mansion",
      city: "Cochin",
      slug: "waterfront-mansion",
      images: [
        "https://images.pexels.com/photos/221455/pexels-photo-221455.jpeg",
      ],
      minprice: 12000000,
      maxprice: 16000000,
      maplocation: "Marine Drive, Cochin",
      name: "Waterfront Mansion",
      location: "Cochin, Kerala",
      price: 12000000,
      beds: 6,
      baths: 8,
      sqft: 9600,
      type: "Luxury Mansion",
      features: ["Backwater Views", "Boat Dock", "Private Pool"],
      yearBuilt: 2021,
      rating: 5.0,
      image: "https://images.pexels.com/photos/221455/pexels-photo-221455.jpeg",
    },
  ];

  useEffect(() => {
    setAnimateCards(true);
  }, []);

  const filteredProperties = properties.filter((property) => {
    const searchTermLower = slug?.toLowerCase() || "";

    const matchesFilters =
      (!filters.minPrice || property.price >= parseInt(filters.minPrice)) &&
      (!filters.maxPrice || property.price <= parseInt(filters.maxPrice)) &&
      (!filters.location ||
        property.location
          .toLowerCase()
          .includes(filters.location.toLowerCase())) &&
      (!filters.type ||
        property.type.toLowerCase().includes(filters.type.toLowerCase())) &&
      (!filters.beds || property.beds === parseInt(filters.beds)) &&
      (!filters.baths || property.baths === parseInt(filters.baths));

    const matchesSlug =
      property.location.toLowerCase().includes(searchTermLower) ||
      property.price.toString().includes(slug) ||
      property.name.toLowerCase().includes(searchTermLower);

    return matchesFilters && matchesSlug;
  });

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentProperties = filteredProperties.slice(
    indexOfFirstItem,
    indexOfLastItem
  );
  const totalPages = Math.ceil(filteredProperties.length / itemsPerPage);

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return; // Prevent invalid page numbers
    setCurrentPage(page);
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const resetFilters = () => {
    setFilters({
      minPrice: "",
      maxPrice: "",
      location: "",
      type: "",
      beds: "",
      baths: "",
    });
  };

  const [isExpanded, setIsExpanded] = useState(true);

  const toggleFilter = () => {
    setIsExpanded(!isExpanded);
  };

  const NoResultsFound = () => (
    <div className="relative flex flex-col items-center justify-center min-h-[70vh] p-8 rounded-xl shadow-sm border border-gray-100">
      {/* Decorative Background Pattern */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute h-full w-full opacity-[0.2]"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(173, 216, 230, 0.3) 1px, transparent 0)`,
            backgroundSize: "36px 36px",
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center max-w-2xl mx-auto text-center">
        {/* Icon Group */}
        <div className="relative mb-8">
          {/* Multi-Layer Pulse Effect */}
          <div
            className="absolute inset-0 animate-ping-multi-large bg-blue-200 rounded-full opacity-15"
            style={{ transform: "scale(4)" }} // Increased outermost range
          />
          <div
            className="absolute inset-1 animate-ping-multi-large bg-blue-100 rounded-full opacity-10"
            style={{ transform: "scale(3.5)" }} // Increased middle range
          />
          <div
            className="absolute inset-2 animate-ping-multi-large bg-blue-50 rounded-full opacity-5"
            style={{ transform: "scale(3)" }} // Increased innermost range
          />

          {/* Main Icons */}
          <div className="relative flex items-center justify-center p-6">
            <FileText className="h-36 w-36 text-blue-200" />
            <div className="absolute animate-revolve">
              <Search
                className="h-20 w-20 text-blue-500"
                style={{
                  animationDuration: "4s",
                  animationTimingFunction: "linear",
                  transformOrigin: "200px center", // Adjusts the radius of revolution
                }}
              />
            </div>

            {/* Status Badge */}
            <div className="absolute -top-2 left-[60%] bg-gradient-to-r from-blue-500 to-blue-400 text-white rounded-full px-5 py-2 text-sm font-medium shadow-md">
              Searching...
            </div>
          </div>
        </div>

        {/* Text Content */}
        <h2 className="text-4xl font-semibold text-gray-700 mt-16">
          No Properties Found
        </h2>
      </div>

      {/* CSS Animation */}
      <style jsx>{`
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes float-large {
          0% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-50px); /* Increased range */
          }
          100% {
            transform: translateY(0px);
          }
        }
        @keyframes float-reverse-large {
          0% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(50px); /* Increased range */
          }
          100% {
            transform: translateY(0px);
          }
        }
        @keyframes bounce-slow-large {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-40px); /* Increased range */
          }
        }
        @keyframes ping-multi-large {
          0% {
            transform: scale(1);
            opacity: 1;
          }
          75% {
            transform: scale(3.5); /* Increased scale */
            opacity: 0.3;
          }
          100% {
            transform: scale(4.5); /* Increased scale */
            opacity: 0;
          }
        }
        @keyframes revolve {
          0% {
            transform: rotate(0deg) translateX(200px) rotate(0deg); /* Increased radius */
          }
          100% {
            transform: rotate(360deg) translateX(200px) rotate(-360deg);
          }
        }

        .animate-spin-slow {
          animation: spin-slow 5s linear infinite;
        }
        .animate-float-large {
          animation: float-large 10s ease-in-out infinite;
        }
        .animate-float-reverse-large {
          animation: float-reverse-large 10s ease-in-out infinite;
        }
        .animate-bounce-slow-large {
          animation: bounce-slow-large 8s infinite;
        }
        .animate-ping-multi-large {
          animation: ping-multi-large 6s infinite;
        }
        .animate-revolve {
          animation: revolve 6s linear infinite;
        }
      `}</style>
    </div>
  );

  const toggleMap = () => setShowMap(!showMap);

  const handleCloseInfoWindow = () => {
    setSelectedProperty(null);
  };

  const [selectedProperty, setSelectedProperty] = useState(null);
  const [selectedPropertyId, setSelectedPropertyId] = useState(null);

  const handleCardClick = (property) => {
    setSelectedPropertyId(property._id);
  };

  return (
    <div className=" bg-gradient-to-b from-gray-100 to-gray-200 p-8">
      {currentProperties.length > 0 ? (
        <div className="space-y-12">
          <div className="bg-gradient-to-b from-white to-gray-50/50 rounded-2xl shadow-xl mb-8 border border-gray-100">
            {/* Header Section */}
            <div
              className="flex items-center justify-between px-8 py-6 cursor-pointer hover:bg-gray-50/80 transition-all duration-200 rounded-t-2xl"
              onClick={toggleFilter}
            >
              <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-3">
                <Search className="h-6 w-6 text-blue-600" />
                <span className="bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                  Filter Properties
                </span>
              </h2>

              <button
                className="text-gray-500 hover:text-blue-600 transition-colors duration-200 focus:outline-none"
                aria-label="Toggle Filters"
              >
                {isExpanded ? (
                  <ChevronUp className="h-5 w-5" />
                ) : (
                  <ChevronDown className="h-5 w-5" />
                )}
              </button>
            </div>

            {/* Collapsible Content */}
            <div
              className={`transition-[max-height] duration-300 ease-in-out overflow-hidden border-t border-gray-100`}
              style={{
                maxHeight: isExpanded ? "500px" : "0",
              }}
            >
              <div className="px-8 py-6">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
                  {/* Min Price */}
                  <div className="relative group">
                    <input
                      type="number"
                      name="minPrice"
                      placeholder="Min Price"
                      value={filters.minPrice}
                      onChange={handleFilterChange}
                      className="peer pl-11 pr-4 py-3.5 w-full bg-white/70 backdrop-blur-sm border border-gray-200
                          rounded-xl shadow-sm transition-all duration-200
                          focus:ring-[3px] focus:ring-blue-50 focus:border-blue-400
                          hover:border-gray-300 hover:bg-white
                          focus:outline-none placeholder-gray-400
                          text-gray-700 text-sm font-medium"
                    />
                    <DollarSign
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400
                                   peer-focus:text-blue-500 transition-colors duration-200
                                   group-hover:text-gray-500"
                    />
                    <div
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/5 to-purple-500/5
                            opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    />
                  </div>

                  {/* Max Price */}
                  <div className="relative group">
                    <input
                      type="number"
                      name="maxPrice"
                      placeholder="Max Price"
                      value={filters.maxPrice}
                      onChange={handleFilterChange}
                      className="peer pl-11 pr-4 py-3.5 w-full bg-white/70 backdrop-blur-sm border border-gray-200
                          rounded-xl shadow-sm transition-all duration-200
                          focus:ring-[3px] focus:ring-blue-50 focus:border-blue-400
                          hover:border-gray-300 hover:bg-white
                          focus:outline-none placeholder-gray-400
                          text-gray-700 text-sm font-medium"
                    />
                    <DollarSign
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400
                                   peer-focus:text-blue-500 transition-colors duration-200
                                   group-hover:text-gray-500"
                    />
                    <div
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/5 to-purple-500/5
                            opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    />
                  </div>

                  {/* Location */}
                  <div className="relative group">
                    <input
                      type="text"
                      name="location"
                      placeholder="Location"
                      value={filters.location}
                      onChange={handleFilterChange}
                      className="peer pl-11 pr-4 py-3.5 w-full bg-white/70 backdrop-blur-sm border border-gray-200
                          rounded-xl shadow-sm transition-all duration-200
                          focus:ring-[3px] focus:ring-blue-50 focus:border-blue-400
                          hover:border-gray-300 hover:bg-white
                          focus:outline-none placeholder-gray-400
                          text-gray-700 text-sm font-medium"
                    />
                    <MapPin
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400
                               peer-focus:text-blue-500 transition-colors duration-200
                               group-hover:text-gray-500"
                    />
                    <div
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/5 to-purple-500/5
                            opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    />
                  </div>

                  {/* Type */}
                  <div className="relative group">
                    <input
                      type="text"
                      name="type"
                      placeholder="Type (e.g., Villa)"
                      value={filters.type}
                      onChange={handleFilterChange}
                      className="peer pl-11 pr-4 py-3.5 w-full bg-white/70 backdrop-blur-sm border border-gray-200
                          rounded-xl shadow-sm transition-all duration-200
                          focus:ring-[3px] focus:ring-blue-50 focus:border-blue-400
                          hover:border-gray-300 hover:bg-white
                          focus:outline-none placeholder-gray-400
                          text-gray-700 text-sm font-medium"
                    />
                    <Building
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400
                                 peer-focus:text-blue-500 transition-colors duration-200
                                 group-hover:text-gray-500"
                    />
                    <div
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/5 to-purple-500/5
                            opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    />
                  </div>

                  {/* Beds */}
                  <div className="relative group">
                    <input
                      type="number"
                      name="beds"
                      placeholder="Beds"
                      value={filters.beds}
                      onChange={handleFilterChange}
                      className="peer pl-11 pr-4 py-3.5 w-full bg-white/70 backdrop-blur-sm border border-gray-200
                          rounded-xl shadow-sm transition-all duration-200
                          focus:ring-[3px] focus:ring-blue-50 focus:border-blue-400
                          hover:border-gray-300 hover:bg-white
                          focus:outline-none placeholder-gray-400
                          text-gray-700 text-sm font-medium"
                    />
                    <Bed
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400
                            peer-focus:text-blue-500 transition-colors duration-200
                            group-hover:text-gray-500"
                    />
                    <div
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/5 to-purple-500/5
                            opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    />
                  </div>

                  {/* Baths */}
                  <div className="relative group">
                    <input
                      type="number"
                      name="baths"
                      placeholder="Baths"
                      value={filters.baths}
                      onChange={handleFilterChange}
                      className="peer pl-11 pr-4 py-3.5 w-full bg-white/70 backdrop-blur-sm border border-gray-200
                          rounded-xl shadow-sm transition-all duration-200
                          focus:ring-[3px] focus:ring-blue-50 focus:border-blue-400
                          hover:border-gray-300 hover:bg-white
                          focus:outline-none placeholder-gray-400
                          text-gray-700 text-sm font-medium"
                    />
                    <Bath
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400
                             peer-focus:text-blue-500 transition-colors duration-200
                             group-hover:text-gray-500"
                    />
                    <div
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/5 to-purple-500/5
                            opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    />
                  </div>
                </div>

                <div className="flex justify-between mt-8 items-center">
                  <button
                    onClick={resetFilters}
                    className="bg-gray-100 text-gray-700 px-6 py-3 rounded-xl shadow-sm
                       hover:bg-gray-200 active:bg-gray-300 transition-all duration-200
                       focus:outline-none focus:ring-2 focus:ring-gray-200
                       flex items-center gap-2 font-medium"
                  >
                    <RotateCcw className="h-5 w-5 text-gray-600" />
                    Reset Filters
                  </button>
                  <div className="bg-gradient-to-r from-blue-50 to-blue-50/50 px-5 py-3 rounded-xl">
                    <p className="text-gray-600 flex items-center gap-2 font-medium">
                      <Info className="h-5 w-5 text-blue-500" />
                      {filteredProperties.length} properties found
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-end">
            <button
              onClick={toggleMap}
              className={`
        p-4 
        rounded-full 
        font-medium 
        text-sm 
        shadow-lg 
        transition-all 
        duration-500 
        ease-in-out 
        transform 
        hover:scale-105
        hover:shadow-xl
        flex 
        items-center 
        ${
          showMap
            ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:from-purple-700 hover:to-indigo-700"
            : "bg-gradient-to-r from-rose-400 to-pink-600 text-white hover:from-rose-500 hover:to-pink-700"
        }
      `}
            >
              <div className="flex items-center">
                {showMap ? (
                  <>
                    <LayoutList className="h-5 w-5" />
                  </>
                ) : (
                  <>
                    <MapPin className="h-5 w-5" />
                  </>
                )}
              </div>
            </button>
          </div>
          {showMap ? (
            <>
              <div className="flex flex-col lg:flex-row gap-8">
                {/* Map Section */}
                <div className="lg:w-1/2 h-screen lg:sticky top-0">
                  <div className="relative w-full h-full overflow-hidden rounded-xl shadow-lg">
                    <PropertyMap
                      properties={properties}
                      selectedPropertyId={selectedPropertyId}
                      handleMarkerClick={(property) =>
                        setSelectedPropertyId(property._id)
                      }
                    />
                    {selectedProperty && (
                      <InfoWindow
                        position={{
                          lat:
                            parseFloat(selectedProperty.latitude) ||
                            defaultCenter.lat,
                          lng:
                            parseFloat(selectedProperty.longitude) ||
                            defaultCenter.lng,
                        }}
                        onCloseClick={handleCloseInfoWindow}
                      >
                        <div>
                          <h2>{selectedProperty.propertyname}</h2>
                          <p>{selectedProperty.maplocation}</p>
                        </div>
                      </InfoWindow>
                    )}
                  </div>
                </div>

                {/* Property Cards Section */}
                <div className="space-y-6 lg:w-1/2">
                  {currentProperties.map((property) => (
                    <div
                      key={property.id}
                      onMouseOver={() => handleCardClick(property)}
                      className={`flex flex-col md:flex-row bg-white rounded-3xl shadow-lg transition-all duration-700 ease-out hover:shadow-[0_20px_50px_rgba(8,_112,_184,_0.2)] ${
                        animateCards
                          ? "opacity-100 translate-y-0"
                          : "opacity-0 translate-y-8"
                      }`}
                    >
                      {/* Image Section */}
                      <div className="relative md:w-1/2 h-64 md:h-auto overflow-hidden rounded-t-3xl md:rounded-l-3xl md:rounded-tr-none">
                        <img
                          src={property.image}
                          alt={property.name}
                          className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                        {/* Top Badges */}
                        <div className="absolute top-4 left-4 flex gap-2">
                          <span className="bg-blue-600/90 backdrop-blur-sm text-white text-xs font-medium px-4 py-1.5 rounded-full shadow-lg">
                            {property.type}
                          </span>
                          <span className="bg-yellow-400/90 backdrop-blur-sm text-black text-xs font-medium px-4 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg">
                            <Star className="h-3.5 w-3.5" />
                            {property.rating}
                          </span>
                        </div>
                      </div>

                      {/* Content Section */}
                      <div className="flex flex-col justify-between p-6 md:w-1/2 space-y-6">
                        {/* Property Title & Location */}
                        <div className="space-y-3">
                          <h2 className="text-2xl font-bold text-gray-800 line-clamp-2 group-hover:text-blue-600 transition-colors duration-300">
                            {property.name}
                          </h2>
                          <div className="flex items-center gap-2 text-gray-500">
                            <MapPin className="h-4 w-4 text-blue-500" />
                            <p className="text-base">{property.location}</p>
                          </div>
                        </div>

                        {/* Features Grid */}
                        <div className="grid grid-cols-3 gap-4">
                          <div className="flex flex-col items-center p-3 rounded-xl bg-gray-50 hover:bg-blue-50 transition-colors duration-300">
                            <Bed className="h-5 w-5 text-blue-500 mb-1" />
                            <span className="text-sm font-semibold text-gray-700">
                              {property.beds}
                            </span>
                            <span className="text-xs text-gray-500">Beds</span>
                          </div>
                          <div className="flex flex-col items-center p-3 rounded-xl bg-gray-50 hover:bg-blue-50 transition-colors duration-300">
                            <Bath className="h-5 w-5 text-blue-500 mb-1" />
                            <span className="text-sm font-semibold text-gray-700">
                              {property.baths}
                            </span>
                            <span className="text-xs text-gray-500">Baths</span>
                          </div>
                          <div className="flex flex-col items-center p-3 rounded-xl bg-gray-50 hover:bg-blue-50 transition-colors duration-300">
                            <Square className="h-5 w-5 text-blue-500 mb-1" />
                            <span className="text-sm font-semibold text-gray-700">
                              {property.sqft}
                            </span>
                            <span className="text-xs text-gray-500">sqft</span>
                          </div>
                        </div>

                        {/* Price & Action */}
                        <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                          <div>
                            <p className="text-sm text-gray-500 mb-1">Price</p>
                            <div className="text-2xl font-bold text-gray-800">
                              ${property.price.toLocaleString()}
                            </div>
                          </div>
                          <button className="px-6 py-2.5 bg-blue-500 text-white text-sm font-semibold rounded-full hover:bg-blue-600 transition-colors duration-300 shadow-lg hover:shadow-blue-200">
                            View Details
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Enhanced Pagination */}
              <div className="flex justify-center items-center gap-4 p-6">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`
          flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-sm
          transition-all duration-300 transform hover:scale-105
          ${
            currentPage === 1
              ? "bg-slate-100 text-slate-400 cursor-not-allowed"
              : "bg-white text-slate-800 hover:bg-slate-50 hover:text-blue-600 shadow-md hover:shadow-xl border border-slate-200"
          }
        `}
                >
                  <ChevronLeft size={16} />
                </button>

                <div className="flex gap-3">
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    const startPage = Math.max(
                      1,
                      Math.min(currentPage - 2, totalPages - 4)
                    );
                    const page = startPage + i;

                    return (
                      <button
                        key={page}
                        onClick={() => handlePageChange(page)}
                        className={`
                w-12 h-12 flex items-center justify-center rounded-lg font-medium text-sm
                transition-all duration-300 transform hover:scale-105
                ${
                  currentPage === page
                    ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg ring-2 ring-blue-500 ring-offset-2"
                    : "bg-white text-slate-600 hover:bg-slate-50 hover:text-blue-600 shadow-md hover:shadow-xl border border-slate-200"
                }
              `}
                      >
                        {page}
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`
          flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-sm
          transition-all duration-300 transform hover:scale-105
          ${
            currentPage === totalPages
              ? "bg-slate-100 text-slate-400 cursor-not-allowed"
              : "bg-white text-slate-800 hover:bg-slate-50 hover:text-blue-600 shadow-md hover:shadow-xl border border-slate-200"
          }
        `}
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </>
          ) : (
            <>
              {/* Properties Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {currentProperties.map((property) => (
                  <div
                    key={property.id}
                    className={`group relative overflow-hidden rounded-3xl bg-white shadow-lg transition-all duration-700 ease-out hover:shadow-[0_20px_50px_rgba(8,_112,_184,_0.2)] ${
                      animateCards
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-8"
                    }`}
                  >
                    {/* Image Section with Enhanced Overlay */}
                    <div className="relative overflow-hidden">
                      <img
                        src={property.image}
                        alt={property.name}
                        className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                      {/* Top Badges */}
                      <div className="absolute top-4 left-4 flex gap-2">
                        <span className="bg-blue-600/90 backdrop-blur-sm text-white text-xs font-medium px-4 py-1.5 rounded-full shadow-lg">
                          {property.type}
                        </span>
                        <span className="bg-yellow-400/90 backdrop-blur-sm text-black text-xs font-medium px-4 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg">
                          <Star className="h-3.5 w-3.5" />
                          {property.rating}
                        </span>
                      </div>

                      {/* Action Buttons */}
                      <div className="absolute top-4 right-4 flex gap-2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                        <button
                          onClick={() => toggleFavorite(property.id)}
                          className="p-2.5 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-all duration-300 group/btn"
                        >
                          <Heart
                            className={`h-5 w-5 transition-colors duration-300 ${
                              favorites.has(property.id)
                                ? "text-red-500 fill-red-500"
                                : "text-gray-600 group-hover/btn:text-red-500"
                            }`}
                          />
                        </button>
                        <button className="p-2.5 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-all duration-300 group/share">
                          <Share2 className="h-5 w-5 text-gray-600 group-hover/share:text-blue-500 transition-colors duration-300" />
                        </button>
                      </div>
                    </div>

                    {/* Content Section */}
                    <div className="p-6 space-y-6">
                      {/* Property Title & Location */}
                      <div className="space-y-3">
                        <h2 className="text-xl font-bold text-gray-800 line-clamp-1 group-hover:text-blue-600 transition-colors duration-300">
                          {property.name}
                        </h2>
                        <div className="flex items-center gap-2 text-gray-500">
                          <MapPin className="h-4 w-4 text-blue-500" />
                          <p className="text-sm">{property.location}</p>
                        </div>
                      </div>

                      {/* Features Grid */}
                      <div className="grid grid-cols-3 gap-4">
                        <div className="flex flex-col items-center p-3 rounded-xl bg-gray-50 hover:bg-blue-50 transition-colors duration-300">
                          <Bed className="h-5 w-5 text-blue-500 mb-1" />
                          <span className="text-sm font-semibold text-gray-700">
                            {property.beds}
                          </span>
                          <span className="text-xs text-gray-500">Beds</span>
                        </div>
                        <div className="flex flex-col items-center p-3 rounded-xl bg-gray-50 hover:bg-blue-50 transition-colors duration-300">
                          <Bath className="h-5 w-5 text-blue-500 mb-1" />
                          <span className="text-sm font-semibold text-gray-700">
                            {property.baths}
                          </span>
                          <span className="text-xs text-gray-500">Baths</span>
                        </div>
                        <div className="flex flex-col items-center p-3 rounded-xl bg-gray-50 hover:bg-blue-50 transition-colors duration-300">
                          <Square className="h-5 w-5 text-blue-500 mb-1" />
                          <span className="text-sm font-semibold text-gray-700">
                            {property.sqft}
                          </span>
                          <span className="text-xs text-gray-500">sqft</span>
                        </div>
                      </div>

                      {/* Price & Action */}
                      <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                        <div>
                          <p className="text-sm text-gray-500 mb-1">Price</p>
                          <div className="text-2xl font-bold text-gray-800">
                            ${property.price.toLocaleString()}
                          </div>
                        </div>
                        <button className="px-6 py-2.5 bg-blue-500 text-white text-sm font-semibold rounded-full hover:bg-blue-600 transition-colors duration-300 shadow-lg hover:shadow-blue-200">
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Enhanced Pagination */}
              <div className="flex justify-center items-center gap-4 p-6">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`
          flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-sm
          transition-all duration-300 transform hover:scale-105
          ${
            currentPage === 1
              ? "bg-slate-100 text-slate-400 cursor-not-allowed"
              : "bg-white text-slate-800 hover:bg-slate-50 hover:text-blue-600 shadow-md hover:shadow-xl border border-slate-200"
          }
        `}
                >
                  <ChevronLeft size={16} />
                </button>

                <div className="flex gap-3">
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    const startPage = Math.max(
                      1,
                      Math.min(currentPage - 2, totalPages - 4)
                    );
                    const page = startPage + i;

                    return (
                      <button
                        key={page}
                        onClick={() => handlePageChange(page)}
                        className={`
                w-12 h-12 flex items-center justify-center rounded-lg font-medium text-sm
                transition-all duration-300 transform hover:scale-105
                ${
                  currentPage === page
                    ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg ring-2 ring-blue-500 ring-offset-2"
                    : "bg-white text-slate-600 hover:bg-slate-50 hover:text-blue-600 shadow-md hover:shadow-xl border border-slate-200"
                }
              `}
                      >
                        {page}
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`
          flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-sm
          transition-all duration-300 transform hover:scale-105
          ${
            currentPage === totalPages
              ? "bg-slate-100 text-slate-400 cursor-not-allowed"
              : "bg-white text-slate-800 hover:bg-slate-50 hover:text-blue-600 shadow-md hover:shadow-xl border border-slate-200"
          }
        `}
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </>
          )}
        </div>
      ) : (
        <NoResultsFound />
      )}
    </div>
  );
};

export default PropertyData;
