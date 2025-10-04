import React, { useState } from "react";

const videoData = [
  {
    title: "Home to fun and laughter",
    url: "https://www.youtube.com/embed/nnce9IbXzkg",
  },
  {
    title: "A family that learns and grows together",
    url: "https://www.youtube.com/embed/dT6v19JPnJg",
  },
  {
    title: "Home to honest communication",
    url: "https://www.youtube.com/embed/nnce9IbXzkg",
  },
  {
    title: "Home to a people-first culture",
    url: "https://www.youtube.com/embed/foC7f89ajK0",
  },
];

const HomeVideo = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="bg-gray-100">
      <div className=" w-[90%] mx-auto flex flex-col items-center lg:flex-row lg:justify-start lg:items-start gap-8 px-4 py-8 ">
        {/* Video Tabs */}
        <div className="w-full lg:w-1/2 space-y-3">
          <h2 className="text-gray-600 uppercase text-sm tracking-wide">
            Videos
          </h2>
          <h3 className="text-gray-900 font-semibold text-2xl mb-4">
            Stories from <span className="font-bold">our Teams</span>
          </h3>

          {videoData.map((video, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`w-full flex items-center gap-2 p-4 border rounded-lg transition-colors ${
                activeIndex === index
                  ? "bg-blue-100 border-blue-300 text-blue-800"
                  : "bg-white border-gray-300 text-gray-800 hover:bg-gray-100"
              }`}
            >
              <span className="text-lg">
                {activeIndex === index ? "⏸️" : "▶️"}
              </span>
              <span className="text-sm font-medium">{video.title}</span>
            </button>
          ))}
        </div>
        {/* Main Video Player */}
        <div className="w-full lg:w-1/2 h-[400px]">
          <iframe
            className="w-full h-full rounded-lg"
            src={videoData[activeIndex].url}
            title={videoData[activeIndex].title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default HomeVideo;
