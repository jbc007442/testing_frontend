import React, { useState } from "react";
import SearchFilter from "../../component/Search/SearchFilter";
import PropertyTabs from "../rent/PropertyTabs";
import HomeProperty from "../home/HomeProperty";

const SingleSaleProperty = () => {
    const images = [
        "https://images.pexels.com/photos/3288104/pexels-photo-3288104.png?auto=compress&cs=tinysrgb&w=800",
        "https://images.pexels.com/photos/1172064/pexels-photo-1172064.jpeg?auto=compress&cs=tinysrgb&w=800",
        "https://images.pexels.com/photos/2387413/pexels-photo-2387413.jpeg?auto=compress&cs=tinysrgb&w=800",
    ];

    const [currentIndex, setCurrentIndex] = useState(0);

    // Function to go to the next image
    const nextImage = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === images.length - 1 ? 0 : prevIndex + 1
        );
    };

    // Function to go to the previous image
    const prevImage = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === 0 ? images.length - 1 : prevIndex - 1
        );
    };

    return (
        <div>
            <div className="">
                <div className="flex flex-col lg:flex-row items-start lg:items-center bg-white rounded-2xl p-6 space-y-6 lg:space-y-0 lg:space-x-6">
                    <div className="w-full lg:w-2/3">
                        <div className="relative w-full ">
                            {/* Carousel container */}
                            <div className="w-full overflow-hidden rounded-xl relative">
                                {/* Image */}
                                <img
                                    src={images[currentIndex]}
                                    alt={`mage ${currentIndex + 1}`}
                                    className="w-full h-[600px] object-cover rounded-xl transition-transform duration-500 ease-in-out transform"
                                />

                                {/* Previous button (inside the carousel) */}
                                <button
                                    onClick={prevImage}
                                    className="absolute top-1/2 left-2 transform -translate-y-1/2 bg-gray-900 text-white h-12 w-12 flex items-center justify-center rounded-full hover:bg-gray-800 transition-transform duration-200 ease-in-out hover:scale-105"
                                >
                                    ❮
                                </button>

                                {/* Next button (inside the carousel) */}
                                <button
                                    onClick={nextImage}
                                    className="absolute top-1/2 right-2 transform -translate-y-1/2 bg-gray-900 text-white h-12 w-12 flex items-center justify-center rounded-full hover:bg-gray-800 transition-transform duration-200 ease-in-out hover:scale-105"
                                >
                                    ❯
                                </button>

                                {/* Image Indicator Dots */}
                                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                                    {images.map((_, index) => (
                                        <button
                                            key={index}
                                            className={`h-2 w-2 rounded-full transition-colors duration-300 ${currentIndex === index ? "bg-gray-900" : "bg-gray-300"
                                                }`}
                                            onClick={() => setCurrentIndex(index)}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="w-full lg:w-1/3 flex flex-col space-y-4 shadow-lg px-4 gap-8 rounded-2xl py-4">
                        <div className="flex justify-between items-center mb-4">
                            <div>
                                <p className="text-sm font-semibold text-gray-700">
                                    201 Prague Dr,
                                </p>
                                <p className="text-sm text-gray-500">San Jose, CA 95119</p>
                            </div>
                            <button className="text-gray-500 hover:text-gray-800">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    class="w-6 h-6"
                                >
                                    <path
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                        stroke-width="2"
                                        d="M5 3v16l7-5 7 5V3z"
                                    />
                                </svg>
                            </button>
                        </div>

                        {/* Property Details */}
                        <div className="flex justify-between text-center mb-4">
                            <div>
                                <p className="text-lg font-semibold">4</p>
                                <p className="text-sm text-gray-500">beds</p>
                            </div>
                            <div>
                                <p className="text-lg font-semibold">3</p>
                                <p className="text-sm text-gray-500">baths</p>
                            </div>
                            <div>
                                <p className="text-lg font-semibold">1,868</p>
                                <p className="text-sm text-gray-500">sqft</p>
                            </div>
                        </div>

                        {/* Price and Split Options */}
                        <div className="flex justify-between items-center mb-6">
                            <p className="text-xl font-bold">$1,650,000</p>
                            <button className="border border-gray-300 rounded-full py-1 px-4 text-sm">
                                Split options
                            </button>
                        </div>

                        {/* Agent Info */}
                        <div className="flex mb-6 flex-col gap-8 rounded-3xl bg-blue-50 p-4">
                            <div className="flex items-center justify-between">
                                <img
                                    src="https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=800"
                                    alt="Agent"
                                    className="rounded-full w-10 h-10 mr-3"
                                />
                                <p className="text-xs text-gray-500">Agent</p>
                            </div>

                            <div className="flex items-center justify-between">
                                <p className="text-sm font-semibold">Amelia Stephenson</p>
                                <button className="ml-auto border border-gray-300 rounded-full py-1 px-4 text-sm">
                                    Contact
                                </button>
                            </div>
                        </div>

                        {/* Request a Tour */}
                        <button className="bg-black text-white w-full py-3 rounded-full font-semibold">
                            Request a tour
                        </button>
                        <p className="text-xs text-center text-gray-500 mt-2">
                            Earliest at 11:00 tomorrow
                        </p>
                    </div>
                </div>
            </div>
            <PropertyTabs />
            <HomeProperty />
        </div>
    );
};

export default SingleSaleProperty;
