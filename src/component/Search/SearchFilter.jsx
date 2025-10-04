import React, { useState } from 'react'
import { MapPin, Building2, DollarSign, Maximize2, MoreHorizontal, Search } from 'lucide-react'

// SearchFilter component
const SearchFilter = () => {
  // Define state for form fields
  const [location, setLocation] = useState('')
  const [propertyType, setPropertyType] = useState('')
  const [priceRange, setPriceRange] = useState('')
  const [bedrooms, setBedrooms] = useState('')

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault()
    // Capture the form data for submission
    const formData = {
      location,
      propertyType,
      priceRange,
      bedrooms,
    }
    console.log('Form submitted:', formData)
    // Add logic to handle search submission, such as an API call
  }

  return (
    <form onSubmit={handleSubmit} className="w-full p-4">
      <div className="flex flex-wrap items-center justify-center gap-4 p-4 bg-white rounded-full shadow-md">
        {/* Location input */}
        <div className="flex items-center gap-2 px-4 py-2 text-gray-600 bg-gray-50 hover:bg-gray-100 rounded-full transition-colors duration-200 w-full sm:w-auto">
          <MapPin size={18} />
          <div className="sm:block w-full">
            <div className="text-xs text-gray-400">Location</div>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Enter location"
              className="text-sm font-medium border-none bg-transparent focus:outline-none w-full"
            />
          </div>
        </div>

        {/* Property type input */}
        <div className="flex items-center gap-2 px-4 py-2 text-gray-600 bg-gray-50 hover:bg-gray-100 rounded-full transition-colors duration-200 w-full sm:w-auto">
          <Building2 size={18} />
          <div className="sm:block w-full">
            <div className="text-xs text-gray-400">Property type</div>
            <input
              type="text"
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
              placeholder="Enter property type"
              className="text-sm font-medium border-none bg-transparent focus:outline-none w-full"
            />
          </div>
        </div>

        {/* Price range input */}
        <div className="flex items-center gap-2 px-4 py-2 text-gray-600 bg-gray-50 hover:bg-gray-100 rounded-full transition-colors duration-200 w-full sm:w-auto">
          <DollarSign size={18} />
          <div className="sm:block w-full">
            <div className="text-xs text-gray-400">Price</div>
            <input
              type="text"
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              placeholder="Enter price range"
              className="text-sm font-medium border-none bg-transparent focus:outline-none w-full"
            />
          </div>
        </div>

        {/* Bedrooms input */}
        <div className="flex items-center gap-2 px-4 py-2 text-gray-600 bg-gray-50 hover:bg-gray-100 rounded-full transition-colors duration-200 w-full sm:w-auto">
          <Maximize2 size={18} />
          <div className="sm:block w-full">
            <div className="text-xs text-gray-400">Bedrooms</div>
            <input
              type="text"
              value={bedrooms}
              onChange={(e) => setBedrooms(e.target.value)}
              placeholder="Enter number of bedrooms"
              className="text-sm font-medium border-none bg-transparent focus:outline-none w-full"
            />
          </div>
        </div>

        {/* More button */}
        <button
          type="button"
          className="flex items-center gap-2 px-4 py-2 text-gray-600 bg-gray-50 hover:bg-gray-100 rounded-full transition-colors duration-200 w-full sm:w-auto"
        >
          <MoreHorizontal size={18} />
          <span className="hidden sm:inline">More</span>
        </button>

        {/* Search button */}
        <button
          type="submit"
          className="px-6 py-2 bg-gray-900 text-white rounded-full hover:bg-gray-800 transition-colors duration-200 flex items-center gap-2 w-full sm:w-auto"
        >
          <Search size={18} />
          <span className="hidden sm:inline">Search</span>
        </button>
      </div>
    </form>
  )
}

export default SearchFilter
