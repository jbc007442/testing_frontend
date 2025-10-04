import React, { useState, useRef, useEffect } from "react";
import {
  Search,
  Bell,
  UserCircle,
  Menu,
  LogOut,
  User,
  Settings,
  ChevronDown,
} from "lucide-react";

const Header = ({ isDarkMode, isMobileMenuOpen, setMobileMenuOpen }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Luxury Icon Wrapper
  const LuxuryIcon = ({
    icon: Icon,
    size = 24,
    className = "",
    strokeWidth = 1.5,
    hoverEffect = true,
  }) => (
    <div className={`relative inline-block ${hoverEffect ? "group" : ""}`}>
      {hoverEffect && (
        <div className="absolute -inset-2 bg-gradient-to-br from-neutral-200/50 to-neutral-300/50 rounded-full opacity-0 group-hover:opacity-100 blur-lg transition-all duration-500"></div>
      )}
      <Icon
        size={size}
        strokeWidth={strokeWidth}
        className={`
          relative z-10 
          ${
            hoverEffect
              ? "transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:text-opacity-100"
              : ""
          }
          text-neutral-700 text-opacity-70 hover:text-opacity-100
          ${className}
        `}
      />
    </div>
  );

  return (
    <header
      className={`p-5 shadow-md sticky top-0 z-50 ${
        isDarkMode
          ? "bg-neutral-900/90 text-neutral-200 backdrop-blur-lg"
          : "bg-white/90 text-neutral-800 backdrop-blur-lg"
      } transition-colors duration-500`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden flex items-center justify-center p-2 rounded-full hover:bg-neutral-200/30 dark:hover:bg-neutral-700/30 transition-all duration-300"
        >
          <LuxuryIcon icon={Menu} size={28} />
        </button>

        {/* Search Input */}
        <div className="relative flex-1 mx-6 max-w-lg">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 dark:text-neutral-500">
            <LuxuryIcon icon={Search} size={22} hoverEffect={false} />
          </div>
          <input
            type="text"
            placeholder="Search..."
            className={`
              pl-12 pr-6 py-3 rounded-full border
              ${
                isDarkMode
                  ? "border-neutral-700 bg-neutral-800/80 text-neutral-200"
                  : "border-neutral-200/50 bg-white/80 text-neutral-800"
              }
              focus:outline-none focus:ring-2 focus:ring-blue-500/50 
              w-full transition-all duration-500 
              placeholder-neutral-400/70 tracking-wide
            `}
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-6">
          {/* Notification Bell */}
          <div className="relative group">
            <LuxuryIcon
              icon={Bell}
              size={28}
              className="cursor-pointer text-neutral-600 dark:text-neutral-300"
            />
            <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-red-500 animate-pulse group-hover:scale-110 transition"></span>
          </div>

          {/* User Profile Dropdown */}
          <div ref={dropdownRef} className="relative">
            <div
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 cursor-pointer hover:bg-neutral-200/30 dark:hover:bg-neutral-700/30 px-3 py-2 rounded-full transition-all duration-300 group"
            >
              <UserCircle className="w-8 h-8 text-neutral-600 dark:text-neutral-300 group-hover:scale-105 transition" />
              <span className="hidden sm:inline text-sm font-medium tracking-wide">
                Propcodes
              </span>
              <LuxuryIcon
                icon={ChevronDown}
                size={20}
                hoverEffect={false}
                className={`
                  transition-transform duration-300 
                  ${isDropdownOpen ? "rotate-180" : ""}
                `}
              />
            </div>

            {/* Dropdown Menu */}
            {isDropdownOpen && (
              <div
                className={`
                  absolute right-0 mt-4 w-64 rounded-2xl shadow-2xl 
                  ${
                    isDarkMode
                      ? "bg-neutral-800/90 text-neutral-200"
                      : "bg-white/90 text-neutral-800"
                  }
                  backdrop-blur-lg border border-neutral-200/30 
                  transition-all duration-500 origin-top-right
                  animate-dropdown-enter
                `}
              >
                <div className="py-2">
                  {[
                    {
                      icon: User,
                      text: "Profile",
                      action: () => console.log("Profile clicked"),
                    },
                    {
                      icon: Settings,
                      text: "Settings",
                      action: () => console.log("Settings clicked"),
                    },
                    {
                      icon: LogOut,
                      text: "Logout",
                      action: () => console.log("Logout clicked"),
                      className: "text-red-500 hover:bg-red-50",
                    },
                  ].map((item, index) => (
                    <div
                      key={index}
                      onClick={item.action}
                      className={`
                        flex items-center gap-3 px-6 py-3 
                        cursor-pointer hover:bg-neutral-100/30 
                        dark:hover:bg-neutral-700/30 
                        transition-all duration-300
                        ${item.className || ""}
                      `}
                    >
                      <LuxuryIcon
                        icon={item.icon}
                        size={20}
                        className="text-neutral-600 dark:text-neutral-300"
                      />
                      <span className="text-sm tracking-wide">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
