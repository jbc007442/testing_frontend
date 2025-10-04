import React, { useState, useEffect } from "react";
import { Info,  ChevronLeft, ChevronRight, Compass } from "lucide-react";

const HomeYoutube = () => {
  const videoData = [
    {
      url: "https://www.youtube.com/embed/RkpvBZFVxGg",
      title: "Video 1",
    },
    {
      url: "https://www.youtube.com/embed/dT6v19JPnJg",
      title: "Video 2",
    },
    {
      url: "https://www.youtube.com/embed/nnce9IbXzkg",
      title: "Video 3",
    },
    {
      url: "https://www.youtube.com/embed/-j3mqigQ99Y",
      title: "Video 4",
    },
    {
      url: "https://www.youtube.com/embed/foC7f89ajK0",
      title: "Video 5",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Autoplay functionality
  useEffect(() => {
    const interval = setInterval(() => {
      nextVideo();
    }, 5000); // Change video every 5 seconds

    return () => clearInterval(interval); // Clear interval on unmount
  }, [currentIndex]);

  const nextVideo = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === videoData.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevVideo = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? videoData.length - 1 : prevIndex - 1
    );
  };

  return (
    <div className="w-[90%] mx-auto py-10 px-4 lg:px-0 flex flex-col lg:flex-row space-y-6 lg:space-y-0 lg:space-x-10">
      {/* Text Section */}
      <div className="lg:w-1/2 h-full space-y-8">
        {/* Icon and Header */}
        <div className="flex items-center gap-4">
          <Info className="text-blue-900 w-10 h-10 flex-shrink-0 animate-pulse" />
          <h2 className="text-4xl lg:text-5xl font-extrabold text-[#01375b] leading-tight">
            Hear from Us
          </h2>
        </div>

        {/* Decorative Divider */}
        <div className="w-24 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full"></div>

        {/* Paragraph */}
        <p className="text-lg lg:text-xl text-gray-600 leading-relaxed lg:leading-loose">
          Discover inspiring stories and experiences shared by our valued
          customers. Learn how our solutions have transformed their journeys and
          added value to their lives.
        </p>

        {/* Additional CTA or Decorative Section */}
        <div className="flex items-center gap-6 mt-4">
          <button className="flex items-center gap-2 px-6 py-3 bg-[#01375b] text-white font-semibold rounded-full hover:from-blue-800 hover:to-indigo-600 transition-transform transform hover:scale-105">
            <Compass className="w-5 h-5" />
            Explore More
          </button>
        </div>
      </div>

      {/* Carousel Section */}
      <div className="lg:w-1/2 flex flex-col items-center space-y-6 relative">
        {/* Video Carousel */}
        <div className="relative w-full h-64 lg:h-80 overflow-hidden rounded-2xl flex items-center justify-center">
          {videoData.map((video, index) => {
            const position = index - currentIndex;
            const translateX =
              position === 0
                ? "translate-x-0"
                : position === 1
                ? "translate-x-20"
                : "-translate-x-20";
            const scale = position === 0 ? "scale-100" : "scale-75";
            const zIndex = position === 0 ? "z-10" : "z-0";
            const opacity = position === 0 ? "opacity-100" : "opacity-50";
            const rotation =
              position === 1 ? "rotate-6" : position === -1 ? "-rotate-6" : "";

            return (
              <div
                key={index}
                className={`absolute w-3/4 h-full transition-transform duration-500 rounded-2xl ${translateX} ${scale} ${zIndex} ${opacity} ${rotation}`}
              >
                <iframe
                  title={video.title}
                  src={video.url}
                  className="w-full h-full rounded-2xl border-[2px] border-gray-500"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            );
          })}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-center items-center space-x-6">
          <button
            onClick={prevVideo}
            className="flex items-center justify-center w-12 h-12 bg-blue-900 text-white rounded-full transition-transform hover:scale-110 "
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={nextVideo}
            className="flex items-center justify-center w-12 h-12 bg-blue-900 text-white rounded-full transition-transform hover:scale-110 "
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomeYoutube;
