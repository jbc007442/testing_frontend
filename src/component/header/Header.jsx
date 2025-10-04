import React, { useState } from "react";
import { Link } from "react-router-dom";
import { User, X, Menu } from "lucide-react";
import logo from "../../assets/logo/logo.png";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [activeItem, setActiveItem] = useState("Home");

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Agents", path: "/agents" },
    { name: "Rent", path: "/rent" },
    { name: "Sale", path: "/sale" },
    { name: "PG", path: "/pg" },
    { name: "Plans", path: "/plans" },
    { name: "Blogs", path: "/blogs" },
    { name: "Post-Property", path: "/dashboard/PostProperty" },
  ];

  return (
    <nav className="sticky top-0 z-[99999] bg-white shadow-md border-b border-gray-100">
      <div className="w-full lg:w-[90%] mx-auto px-4 py-4 md:px-6">
        <div className="flex items-center justify-between">
          {/* Mobile Hamburger Button */}
          <button
            className="md:hidden transition-transform hover:scale-110"
            onClick={() => setIsOpen(true)}
          >
            <Menu className="w-7 h-7 text-[#01375b] hover:text-opacity-70" />
          </button>

          {/* Logo on Left */}
          <div className="md:w-60 flex items-center">
            <img
              className="w-40 md:w-60 lg:w-80 transform transition-transform hover:scale-105"
              src={logo}
              alt="Logo"
            />
          </div>

          {/* Centered Navigation for Desktop */}
          <div className="hidden md:flex flex-1 justify-center items-center">
            <div className="flex space-x-6 px-6 py-2">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setActiveItem(item.name)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold tracking-wider uppercase transition duration-300 ease-in-out transform hover:scale-105 ${
                    activeItem === item.name
                      ? "bg-[#01375b] text-white shadow-lg"
                      : "text-gray-700 hover:bg-gray-100 hover:shadow-md"
                  }`}
                >
                  {item.name === "Post-Property" ? (
                    <span className="btn-gradient text-white px-4 py-2 rounded-full">
                      {item.name}
                      <sup className="text-xs ml-1 animate-pulse">free</sup>
                    </span>
                  ) : (
                    item.name
                  )}
                </Link>
              ))}
            </div>
          </div>

          {/* User Icon on Right */}
          <div className="relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="p-3 rounded-full bg-gray-100 bg-opacity-70 hover:bg-opacity-100 transition-all duration-300 ease-in-out transform hover:scale-110 focus:outline-none"
            >
              <User className="text-xl text-[#01375b] hover:text-opacity-70" />
            </button>
            {/* Dropdown Menu */}
            {isDropdownOpen && (
              <div className="absolute right-0 mt-3 w-48 bg-white border border-gray-200 rounded-xl shadow-2xl z-50 overflow-hidden">
                <Link
                  to="/register"
                  onClick={() => setIsDropdownOpen(false)}
                  className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#01375b] transition-colors duration-200"
                >
                  Register
                </Link>
                <div className="border-t border-gray-100"></div>
                <Link
                  to="/login"
                  onClick={() => setIsDropdownOpen(false)}
                  className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#01375b] transition-colors duration-200"
                >
                  Login
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Off-canvas Menu */}
      <div
        className={`fixed top-0 left-0 w-72 h-full bg-white shadow-2xl transform transition-transform duration-400 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } md:hidden z-50`}
      >
        <div className="flex justify-between items-center p-6 shadow-md">
          <img className="h-8" src={logo} alt="Logo" />
          <button
            className="text-[#01375b] hover:text-opacity-70 transition-transform hover:scale-110"
            onClick={() => setIsOpen(false)}
          >
            <X className="w-7 h-7" />
          </button>
        </div>

        {/* Mobile Navigation Links */}
        <div className="flex flex-col space-y-4 p-6">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => {
                setActiveItem(item.name);
                setIsOpen(false);
              }}
              className={`px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider rounded-full transition duration-300 ease-in-out transform hover:scale-105 ${
                activeItem === item.name
                  ? "bg-[#01375b] text-white shadow-lg"
                  : "text-gray-700 hover:bg-gray-100 hover:shadow-md"
              }`}
            >
              {item.name === "Post-Property" ? (
                <span className="btn-gradient text-white px-4 py-2 rounded-full">
                  {item.name}
                </span>
              ) : (
                item.name
              )}
            </Link>
          ))}
        </div>
      </div>

      {/* Overlay when menu is open */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black opacity-50 z-40"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </nav>
  );
};

export default Header;
