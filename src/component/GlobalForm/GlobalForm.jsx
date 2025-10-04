import React, { useState } from 'react'
import { 
  Contact, 
  Mail, 
  Phone, 
  MessageCircle, 
  ChevronDown, 
  CheckCircle2, 
  Send 
} from 'lucide-react'

const Badge = ({ children, variant = "default", className = "" }) => {
  const variantStyles = {
    default: "bg-blue-100 text-blue-600",
    outline: "border border-blue-200 text-blue-500 bg-white"
  }

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${variantStyles[variant]} ${className}`}>
      {children}
    </span>
  )
}

const GlobalForm = () => {
  const [isChecked, setIsChecked] = useState(false)
  const [selectedCountry, setSelectedCountry] = useState('IN (+91)')
  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    email: '',
    message: ''
  })

  const countries = [
    { code: 'IN', label: 'IN (+91)' },
    { code: 'US', label: 'US (+1)' },
    { code: 'UK', label: 'UK (+44)' },
  ]

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!isChecked) {
      alert('Please agree to the Terms of Use')
      return
    }
    // Form submission logic
    console.log('Form submitted', formData)
  }

  return (
    <div className="bg-white/90 backdrop-blur-lg p-8 border-2 border-gray-100 rounded-3xl shadow-sm max-w-md mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-extrabold text-gray-900">
          Request a Call Back
        </h2>
        <Badge>
          VIP Service
        </Badge>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Full Name */}
        <div className="relative">
          <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
            <Contact size={16} className="mr-2 text-blue-500" />
            Full Name
            <span className="text-red-500 ml-1">*</span>
          </label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-300 bg-gray-50"
            placeholder="Enter your full name"
          />
        </div>

        {/* Mobile Number */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
            <Phone size={16} className="mr-2 text-blue-500" />
            Mobile Number
            <span className="text-red-500 ml-1">*</span>
          </label>
          <div className="flex">
            <div className="relative w-1/3">
              <select
                value={selectedCountry}
                onChange={(e) => setSelectedCountry(e.target.value)}
                className="w-full px-3 py-3 border-2 border-gray-200 rounded-l-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none"
              >
                {countries.map((country) => (
                  <option key={country.code} value={country.label}>
                    {country.label}
                  </option>
                ))}
              </select>
              <ChevronDown 
                size={16} 
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 pointer-events-none" 
              />
            </div>
            <input
              type="tel"
              name="mobile"
              value={formData.mobile}
              onChange={handleInputChange}
              required
              className="flex-grow px-4 py-3 border-2 border-gray-200 rounded-r-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
              placeholder="Enter mobile number"
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
            <Mail size={16} className="mr-2 text-blue-500" />
            Email ID
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
            placeholder="Enter your email ID"
          />
        </div>

        {/* Message */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
            <MessageCircle size={16} className="mr-2 text-blue-500" />
            Message
            <span className="text-red-500 ml-1">*</span>
          </label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
            placeholder="I am interested in 4S The Aurrum."
            rows="4"
          />
        </div>

        {/* Terms Checkbox */}
        <div className="flex items-center">
          <input
            type="checkbox"
            checked={isChecked}
            onChange={() => setIsChecked(!isChecked)}
            className="h-5 w-5 text-blue-500 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
          />
          <label className="ml-3 text-sm text-gray-700 flex items-center">
            <CheckCircle2 
              size={16} 
              className={`mr-1 ${isChecked ? 'text-green-500' : 'text-gray-400'}`} 
            />
            I agree to the{" "}
            <a href="#" className="text-blue-500 underline ml-1">
              Terms of Use
            </a>
          </label>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={!isChecked}
          className={`w-full text-white py-3 px-4 rounded-xl transition duration-300 flex items-center justify-center space-x-2 ${
            isChecked 
              ? 'bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600' 
              : 'bg-gray-400 cursor-not-allowed'
          }`}
        >
          <Send size={18} />
          <span>Request a Call Back</span>
        </button>
      </form>
    </div>
  )
}

export default GlobalForm
