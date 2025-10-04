import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { Home, ChevronRight, ChevronLeft, Sun, Moon, ChevronDown } from "lucide-react";
import logo from "../assets/logo/logo.png";


// NavItem Component
const NavItem = ({ item, isCollapsed }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const toggleDropdown = (e) => {
    if (item.subItems) {
      e.stopPropagation();
      setIsDropdownOpen(!isDropdownOpen);
    }
  };

  return (
    <div className="mb-1">
      {/* Top-level NavLink or Dropdown Trigger */}
      {item.subItems ? (
        <button
          onClick={toggleDropdown}
          className={`flex items-center justify-between px-4 py-3 w-full rounded-lg transition-colors duration-200 ${"text-gray-500 hover:bg-gray-100 dark:hover:bg-blue-200"
            }`}
        >
          <div className="flex items-center">
            <item.icon className={`${isCollapsed ? "w-6 h-6" : "w-5 h-5 mr-3"}`} />
            {!isCollapsed && <span>{item.name}</span>}
          </div>
          <ChevronDown className={`w-4 h-4 transition-transform ${isDropdownOpen ? "rotate-180" : ""}`} />
        </button>
      ) : (
        <NavLink
          to={`/dashboard/${item.path || ""}`}
          className={({ isActive }) =>
            `flex items-center px-4 py-3 w-full rounded-lg transition-colors duration-200 ${isActive ? "bg-blue-500 text-white" : "text-gray-500 hover:bg-gray-100 dark:hover:bg-blue-200"
            }`
          }
        >
          <item.icon className={`${isCollapsed ? "w-6 h-6" : "w-5 h-5 mr-3"}`} />
          {!isCollapsed && <span>{item.name}</span>}
        </NavLink>
      )}

      {/* Dropdown SubItems */}
      {!isCollapsed && item.subItems && isDropdownOpen && (
        <div className="ml-6 mt-1 space-y-1">
          {item.subItems.map((subItem) => (
            <NavLink
              key={subItem.name}
              to={`/dashboard/${subItem.path}`}
              className={({ isActive }) =>
                `flex items-center px-4 py-2 w-full rounded-lg transition-colors duration-200 ${isActive ? "bg-blue-500 text-white" : "text-gray-500 hover:bg-gray-100 dark:hover:bg-blue-200"
                }`
              }
            >
              <subItem.icon className="w-4 h-4 mr-3" />
              <span>{subItem.name}</span>
            </NavLink>
          ))}
        </div>
      )}
    </div>
  );
};

// Sidebar Component
const Sidebar = ({
  navigation = [],
  isSidebarCollapsed,
  setSidebarCollapsed,
  isDarkMode,
  setIsDarkMode,
  isMobileMenuOpen,
}) => {
  return (
    <aside
      className={`fixed top-0 left-0 h-screen shadow-lg transition-all duration-300 z-50 overflow-y-auto ${isSidebarCollapsed ? "w-20" : "w-64"
        } ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"} ${isDarkMode ? "bg-gray-800 text-gray-200" : "bg-white text-gray-800"
        }`}
    >
      <div className="flex items-center justify-between p-4">
        <Home className="w-6 h-6 text-blue-600" />
        {/* {!isSidebarCollapsed && <span className="ml-2 rounded h-6"><img className="rounded-lg" src={image}/></span>} */}
        <img src={logo} className={`hidden lg:block`} onClick={() => setSidebarCollapsed(!isSidebarCollapsed)}/>
        <button
          onClick={() => setSidebarCollapsed(!isSidebarCollapsed)}
          className="hidden lg:block text-gray-500 dark:text-gray-500 rounded-lg"
        >
          {isSidebarCollapsed ? <ChevronRight /> : <ChevronLeft />}
        </button>
      </div>
      <nav className="mt-6 px-4 ">
        {navigation.map((item) => (
          <NavItem key={item.name} item={item} isCollapsed={isSidebarCollapsed} />
        ))}
      </nav>
      <div className="relative bottom-0 w-full p-4">
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          className={`flex items-center w-full p-2 rounded-lg transition duration-200 ${isDarkMode ? "bg-gray-800 text-gray-200" : "bg-white text-gray-600"
            }`}
        >
          {isDarkMode ? <Sun /> : <Moon />}
          {!isSidebarCollapsed && <span className="ml-2">{isDarkMode ? "Light Mode" : "Dark Mode"}</span>}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
