import { useState, useEffect } from "react";
import Search from "../Search/Search";

const carouselImages = [
  "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1773&q=80",
  "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80",
  "https://images.pexels.com/photos/87223/pexels-photo-87223.jpeg?auto=compress&cs=tinysrgb&w=800",
];

function Hero() {
  const popularSearches = ["Gurugram", "Delhi", "Noida"];

  const [currentSlide, setCurrentSlide] = useState(0);

  // Autoplay functionality using useEffect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) =>
        prev === carouselImages.length - 1 ? 0 : prev + 1
      );
    }, 2000); // Slide every 2 seconds

    return () => clearInterval(interval); // Cleanup the interval on component unmount
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) =>
      prev === carouselImages.length - 1 ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? carouselImages.length - 1 : prev - 1
    );
  };

  return (
    <div className="relative overflow-hidden h-[60vh] flex items-center justify-center px-4 sm:px-6 lg:px-8">
      {/* Carousel Images */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-all duration-700 ease-in-out"
        style={{
          backgroundImage: `url(${carouselImages[currentSlide]})`,
        }}
      >
        <div className="absolute inset-0 bg-gray-900 bg-opacity-50"></div>
      </div>



      {/* Hero Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto">
        <div className="w-full">
          <h1 className="text-xl sm:text-2xl md:text-[40px] font-semibold mb-12">
            "Find Your Perfect Home"
          </h1>
        </div>

        {/* Search Component */}
        <Search />

        {/* Popular Search */}
        <div className="mt-6 flex lg:flex-row flex-col items-center gap-2 justify-center">
          <p className="text-2xl px-4 py-2 text-center ">POPULAR SEARCH</p>
          <div className="flex justify-center gap-2">
            {popularSearches.map((search) => (
              <button
                key={search}
                className="px-4 py-2 bg-white text-black rounded text-sm hover:bg-opacity-30 transition-colors"
              >
                {search}
              </button>
            ))}
          </div>
        </div>
      </div>


    </div>
  );
}

export default Hero;
