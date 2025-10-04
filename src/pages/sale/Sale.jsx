import React, { useState } from "react";
import FilterSidebar from "../../component/postProperty/FilterSidebar";
import PropertyList from "../../component/postProperty/PropertyList";
import PropertyList2 from "../../component/postProperty/PropertyList2";
import { FaMap, FaList } from "react-icons/fa";

const MapView = () => (
    <div className="w-full lg:w-1/2 sticky top-36 h-screen transition-opacity duration-500 ease-in-out">
        <div className="inset-0 my-2 px-2">
            <iframe
                src="https://www.google.com/maps/embed?pb=..." // Replace with the URL you want to embed
                className="w-full h-screen rounded shadow"
                title="Map"
                allowFullScreen
            />
        </div>
    </div>
);

const Sale = () => {
    const [showMapView, setShowMapView] = useState(true);

    return (
        <div className="flex flex-col lg:flex-row p-4 relative">
            {/* Sidebar */}
            <FilterSidebar />

            {/* Main content */}
            <div className="flex-1 flex flex-col">
                <div className="flex justify-between items-center p-4 sticky lg:top-14 top-12 bg-white z-20">
                    <h1 className="text-2xl font-semibold">Properties in Oklahoma</h1>
                    <button
                        onClick={() => setShowMapView(!showMapView)}
                        className="ml-4 p-4 bg-[#00568b] text-white rounded-md"
                    >
                        {showMapView ? <FaList /> : <FaMap />}
                    </button>
                </div>

                <div className="flex flex-col lg:flex-row flex-1 transition-all duration-[5000] ease-in-out">
                    {showMapView ? (
                        <div className="flex flex-col lg:flex-row flex-1 opacity-100 scale-100 transition-all duration-500 ease-in-out">
                            {/* Property Cards with Map View */}
                            <PropertyList />
                            <MapView />
                        </div>
                    ) : (
                        <div className="flex-1 opacity-100 scale-100 transition-all duration-[5000] ease-in-out">
                            {/* Property List2 View */}
                            <PropertyList2 />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Sale;
