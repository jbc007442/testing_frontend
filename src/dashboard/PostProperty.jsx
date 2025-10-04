import React, { useState, useMemo } from "react";
import { Home, Users, IndianRupee } from "lucide-react";
import PostRent from "./PostRent";
import PostSale from "./PostSale";
import PostPG from "./PostPG";

const PostProperty = () => {
  const [activeTab, setActiveTab] = useState("rent"); // Default active tab is "rent"
  const [fade, setFade] = useState(false); // Track fade effect

  const handleTabChange = (tab) => {
    if (tab === activeTab) return; // Prevent unnecessary reloads

    // Trigger fade out effect
    setFade(true);

    // Change tab after a delay for fade effect
    setTimeout(() => {
      setActiveTab(tab); // Update the active tab
      setFade(false); // Remove fade effect
    }, 300); // Fade duration
  };

  // Memoize the active component based on `activeTab`
  const activeComponent = useMemo(() => {
    switch (activeTab) {
      case "rent":
        return <PostRent />;
      case "pg":
        return <PostPG />;
      default:
        return <PostSale />;
    }
  }, [activeTab]);

  return (
    <div className="relative flex flex-col items-center min-h-screen bg-gradient-to-r from-blue-50 via-white to-gray-50 px-4 py-6">
      {/* Background Design */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 w-36 h-36 bg-blue-100 rounded-full blur-2xl opacity-50"></div>
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-green-100 rounded-full blur-2xl opacity-50"></div>
        <div className="absolute bottom-5 left-28 w-20 h-20 bg-yellow-100 rounded-full blur-2xl opacity-50"></div>
      </div>

      {/* Title */}
      <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-6 relative z-10">
        Post Property
      </h1>

      {/* Tabs */}
      <div className="flex justify-center items-center gap-12 mb-6 relative z-10">
        {/* Sale Tab */}
        <button
          onClick={() => handleTabChange("sale")}
          className={`group flex items-center bg-gradient-to-r from-yellow-50 to-yellow-100 text-yellow-600 w-40 h-12 rounded-md shadow-md hover:shadow-lg transition-all ${
            activeTab === "sale" ? "border-2 border-yellow-400" : ""
          }`}
        >
          <div className="flex items-center justify-center w-8 h-8 rounded-md bg-yellow-200 group-hover:bg-yellow-300 transition-colors">
            <IndianRupee className="w-5 h-5 text-yellow-700 group-hover:scale-110 transition-transform duration-300" />
          </div>
          <span className="ml-4 text-sm font-semibold tracking-wide group-hover:text-yellow-800">
            Sale
          </span>
        </button>

        {/* Rent Tab */}
        <button
          onClick={() => handleTabChange("rent")}
          className={`group flex items-center bg-gradient-to-r from-blue-50 to-blue-100 text-blue-600 w-40 h-12 rounded-md shadow-md hover:shadow-lg transition-all ${
            activeTab === "rent" ? "border-2 border-blue-400" : ""
          }`}
        >
          <div className="flex items-center justify-center w-8 h-8 rounded-md bg-blue-200 group-hover:bg-blue-300 transition-colors">
            <Home className="w-5 h-5 text-blue-700 group-hover:scale-110 transition-transform duration-300" />
          </div>
          <span className="ml-4 text-sm font-semibold tracking-wide group-hover:text-blue-800">
            Rent
          </span>
        </button>

        {/* PG Tab */}
        <button
          onClick={() => handleTabChange("pg")}
          className={`group flex items-center bg-gradient-to-r from-green-50 to-green-100 text-green-600 w-40 h-12 rounded-md shadow-md hover:shadow-lg transition-all ${
            activeTab === "pg" ? "border-2 border-green-400" : ""
          }`}
        >
          <div className="flex items-center justify-center w-8 h-8 rounded-md bg-green-200 group-hover:bg-green-300 transition-colors">
            <Users className="w-5 h-5 text-green-700 group-hover:scale-110 transition-transform duration-300" />
          </div>
          <span className="ml-4 text-sm font-semibold tracking-wide group-hover:text-green-800">
            PG
          </span>
        </button>
      </div>

      {/* Active Component with Fade Effect */}
      <div
        className={`w-full relative z-10 rounded-lg transition-opacity duration-300 ${
          fade ? "opacity-0" : "opacity-100"
        }`}
      >
        {activeComponent}
      </div>
    </div>
  );
};

export default PostProperty;
