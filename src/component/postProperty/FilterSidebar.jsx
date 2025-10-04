// FilterSidebar.js
import React, { useState } from "react";

const FilterSidebar = () => {
  const [filters, setFilters] = useState({
    propertyType: [],
    priceRange: [100000, 600000],
    bedrooms: 1,
    bathrooms: 1,
    sizeRange: [50, 300],
  });

  const handleCheckboxChange = (e) => {
    const { value, checked } = e.target;
    setFilters((prevFilters) => ({
      ...prevFilters,
      propertyType: checked
        ? [...prevFilters.propertyType, value]
        : prevFilters.propertyType.filter((type) => type !== value),
    }));
  };

  const handleRangeChange = (e, key) => {
    const { value } = e.target;
    setFilters((prevFilters) => ({
      ...prevFilters,
      [key]: Number(value),
    }));
  };

  return (
    <div className="w-64 p-4 border-r border-gray-200 hidden lg:block sticky top-32 h-screen">
      <h2 className="text-xl font-semibold mb-4">Filter by</h2>

      {/* Property Type Filter */}
      <div className="mb-6">
        <h3 className="font-semibold mb-2">Property Type</h3>
        <div className="space-y-2">
          {["Single Family", "Apartment", "Condo"].map((type) => (
            <div key={type}>
              <input
                type="checkbox"
                value={type}
                onChange={handleCheckboxChange}
                checked={filters.propertyType.includes(type)}
                className="mr-2"
              />
              <label>{type}</label>
            </div>
          ))}
        </div>
      </div>

      {/* Price Range Filter */}
      <div className="mb-6">
        <h3 className="font-semibold mb-2">Price Range</h3>
        <input
          type="range"
          min="100000"
          max="600000"
          value={filters.priceRange[1]}
          onChange={(e) => handleRangeChange(e, "priceRange")}
          className="w-full"
        />
        <div className="flex justify-between text-sm">
          <span>${filters.priceRange[0] / 1000}K</span>
          <span>${filters.priceRange[1] / 1000}K</span>
        </div>
      </div>

      {/* Bedrooms Filter */}
      <div className="mb-6">
        <h3 className="font-semibold mb-2">Bedrooms</h3>
        <select
          value={filters.bedrooms}
          onChange={(e) => handleRangeChange(e, "bedrooms")}
          className="w-full border border-gray-300 p-2 rounded-md"
        >
          {[1, 2, 3, 4, 5].map((bed) => (
            <option key={bed} value={bed}>
              {bed}+
            </option>
          ))}
        </select>
      </div>

      {/* Bathrooms Filter */}
      <div className="mb-6">
        <h3 className="font-semibold mb-2">Bathrooms</h3>
        <select
          value={filters.bathrooms}
          onChange={(e) => handleRangeChange(e, "bathrooms")}
          className="w-full border border-gray-300 p-2 rounded-md"
        >
          {[1, 2, 3, 4, 5].map((bath) => (
            <option key={bath} value={bath}>
              {bath}+
            </option>
          ))}
        </select>
      </div>

      {/* Size Filter */}
      <div className="mb-6">
        <h3 className="font-semibold mb-2">Size (sq ft)</h3>
        <input
          type="range"
          min="50"
          max="300"
          value={filters.sizeRange[1]}
          onChange={(e) => handleRangeChange(e, "sizeRange")}
          className="w-full"
        />
        <div className="flex justify-between text-sm">
          <span>{filters.sizeRange[0]} sq ft</span>
          <span>{filters.sizeRange[1]} sq ft</span>
        </div>
      </div>

      <button className="bg-blue-500 text-white py-2 px-4 w-full rounded-md">
        Apply Filters
      </button>
    </div>
  );
};

export default FilterSidebar;
