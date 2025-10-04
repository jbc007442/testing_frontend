// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { Mic, MicOff } from "lucide-react";

// const Search = () => {
//   const [activeTab, setActiveTab] = useState("BUY");
//   const [searchQuery, setSearchQuery] = useState("");
//   const [isListening, setIsListening] = useState(false);
//   const navigate = useNavigate();

//   const tabs = [
//     { id: "BUY", label: "BUY" },
//     { id: "RENT", label: "RENT" },
//     { id: "COMMERCIAL", label: "COMMERCIAL" },
//     { id: "PG", label: "PG" },
//   ];

//   const SpeechRecognition =
//     window.SpeechRecognition || window.webkitSpeechRecognition;
//   const recognition = SpeechRecognition ? new SpeechRecognition() : null;

//   if (recognition) {
//     recognition.continuous = false;
//     recognition.interimResults = false;
//     recognition.lang = "en-US";

//     recognition.onresult = (event) => {
//       setSearchQuery(event.results[0][0].transcript);
//       setIsListening(false);
//     };

//     recognition.onerror = (event) => {
//       console.error("Speech Recognition Error:", event.error);
//       setIsListening(false);
//     };

//     recognition.onend = () => {
//       setIsListening(false);
//     };
//   }

//   const handleVoiceInput = () => {
//     if (isListening) {
//       recognition.stop();
//       setIsListening(false);
//     } else {
//       recognition.start();
//       setIsListening(true);
//     }
//   };

//   const handleSearch = () => {
//     if (searchQuery.trim()) {
//       navigate(`/propertyData/${encodeURIComponent(searchQuery.trim())}`);
//     }
//   };

//   return (
//     <div className="max-w-7xl mx-auto px-4 py-6">
//       {/* Navigation Tabs */}
//       <div className="bg-[#1a365d] rounded-t-xl mx-auto w-[80%] p-4">
//         <div className="flex justify-evenly">
//           {tabs.map((tab) => (
//             <button
//               key={tab.id}
//               onClick={() => setActiveTab(tab.id)}
//               className={`text-white font-bold px-1 text-sm lg:px-4 transition-colors duration-200 ${
//                 activeTab === tab.id ? "opacity-100" : "opacity-70 hover:opacity-90"
//               }`}
//             >
//               {tab.label}
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* Search Bar */}
//       <div className="bg-white rounded-xl px-4 shadow-lg">
//         <div className="flex items-center gap-4">
//           <div className="flex-1 relative">
//             <input
//               type="text"
//               placeholder="Search property, location"
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//               className="w-full px-6 py-4 lg:text-lg text-[10px] text-gray-600 rounded-full border-gray-100 placeholder-gray-400 outline-none"
//             />
//             <button
//               onClick={handleVoiceInput}
//               className="absolute right-0 top-1/2 transform -translate-y-1/2"
//               aria-label="Toggle Voice Search"
//             >
//               {isListening ? (
//                 <MicOff className="lg:w-6 lg:h-6 w-3 h-3 text-red-500" />
//               ) : (
//                 <Mic className="lg:w-6 lg:h-6 w-5 h-5 text-gray-600" />
//               )}
//             </button>
//           </div>
//           <button
//             onClick={handleSearch}
//             className="bg-[#1a365d] text-white font-semibold lg:px-8 px-4 py-2 rounded-xl hover:bg-[#2d4a76] transition-colors duration-200"
//           >
//             Search
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Search;

import React, { useState, useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Mic, MicOff, Search as SearchIcon } from "lucide-react";

const useDebounce = (callback, delay) => {
  const timeoutRef = useRef(null);

  const debouncedCallback = useCallback(
    (...args) => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        callback(...args);
      }, delay);
    },
    [callback, delay]
  );

  return debouncedCallback;
};

const Search = () => {
  const [activeTab, setActiveTab] = useState("BUY");
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [isListening, setIsListening] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const tabs = [
    { id: "BUY", label: "BUY" },
    { id: "RENT", label: "RENT" },
    { id: "COMMERCIAL", label: "COMMERCIAL" },
    { id: "PG", label: "PG" },
  ];

  // Mock API call - Replace with your actual API
  const fetchSuggestions = async (query) => {
    await new Promise((resolve) => setTimeout(resolve, 100));
    return [
      `${query} in delhi`,
      `${query} in Noida`,
      `${query} Properties`,
      `Luxury ${query}`,
    ];
  };

  const debouncedFetch = useDebounce(async (query) => {
    if (query.trim().length > 0) {
      setLoading(true);
      try {
        const results = await fetchSuggestions(query);
        setSuggestions(results);
      } catch (error) {
        console.error("Error fetching suggestions:", error);
        setSuggestions([]);
      } finally {
        setLoading(false);
      }
    } else {
      setSuggestions([]);
    }
  }, 500);

  const handleInputChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    debouncedFetch(query);
  };

  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = SpeechRecognition ? new SpeechRecognition() : null;

  if (recognition) {
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-US";

    recognition.onresult = (event) => {
      const query = event.results[0][0].transcript;
      setSearchQuery(query);
      debouncedFetch(query);
      setIsListening(false);
    };

    recognition.onerror = (event) => {
      console.error("Speech Recognition Error:", event.error);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };
  }

  const handleVoiceInput = () => {
    if (isListening) {
      recognition?.stop();
    } else {
      recognition?.start();
    }
    setIsListening(!isListening);
  };

  const handleSearch = (query = searchQuery) => {
    if (query.trim()) {
      setSuggestions([]);
      navigate(`/propertyData/${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Navigation Tabs */}
      <div className="bg-[#1a365d] rounded-t-xl mx-auto w-[80%] p-4">
        <div className="flex justify-evenly">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`text-white font-bold px-1 text-sm lg:px-4 transition-colors duration-200 
                ${
                  activeTab === tab.id
                    ? "opacity-100 border-white"
                    : "opacity-70 hover:opacity-90"
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-xl px-4 shadow-lg relative">
        <div className="flex items-center gap-4 py-2">
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Search property, location"
              value={searchQuery}
              onChange={handleInputChange}
              className="w-full px-6 py-2 lg:text-sm text-[10px] text-gray-600 rounded-full border-gray-100 placeholder-gray-400 outline-none transition-shadow duration-200"
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
              {loading && (
                <div className="w-4 h-4 border-2 border-gray-300 border-t-blue-500 rounded-full animate-spin" />
              )}
              <button
                onClick={handleVoiceInput}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
                aria-label="Toggle Voice Search"
              >
                {isListening ? (
                  <MicOff className="lg:w-6 lg:h-6 w-3 h-3 text-red-500" />
                ) : (
                  <Mic className="lg:w-6 lg:h-6 w-5 h-5 text-gray-600" />
                )}
              </button>
            </div>
          </div>
          <button
            onClick={() => handleSearch()}
            className="bg-[#1a365d] text-white font-semibold lg:px-8 px-4 py-2 rounded-xl 
              hover:bg-[#2d4a76] transition-all duration-200 flex items-center gap-2
              hover:shadow-lg active:transform active:scale-95"
          >
            <SearchIcon className="w-5 h-5" />
            <span>Search</span>
          </button>
        </div>

        {/* Suggestions Dropdown */}
        {suggestions.length > 0 && (
          <div className="absolute left-0 right-0 bg-white mt-2 rounded-xl shadow-lg border border-gray-200 z-[50] mx-4">
            <div className="p-2 h-52 overflow-y-auto">
              {suggestions.map((suggestion, index) => (
                <div key={index} className="relative">
                  {/* Suggestion Item */}
                  <button
                    onClick={() => handleSearch(suggestion)}
                    className="w-full text-left px-4 py-3 flex items-center gap-3 hover:bg-blue-50 rounded-lg 
               transition-colors duration-200 text-sm lg:text-base text-gray-800"
                  >
                    {/* Optional Icon or Initial */}
                    <div className="flex-shrink-0 w-8 h-8 bg-blue-100 text-gray-500 flex items-center justify-center rounded">
                      <span className="font-bold text-xs">
                        {suggestion.charAt(0)}
                      </span>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{suggestion}</p>
                      <p className="text-gray-500 text-xs">
                        Explore related properties
                      </p>
                    </div>
                  </button>

                  {/* Divider for all but the last item */}
                  {index < suggestions.length - 1 && (
                    <hr className="absolute left-4 right-4 bottom-0 border-gray-200" />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;
