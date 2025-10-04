import React, { useState, useEffect, useRef } from "react";
import { FaStar, FaGoogle } from "react-icons/fa";
import axios from "axios";
const apiUrl = import.meta.env.VITE_API_URL;

const PropertyCard = ({ property, index, active, total }) => {
  const rotateY = (index - active) * 60;
  const translateZ = Math.cos((rotateY * Math.PI) / 180) * 300;
  const translateX = Math.sin((rotateY * Math.PI) / 180) * 300;
  const opacity = Math.cos((rotateY * Math.PI) / 180) * 0.5 + 0.5;
  const scale = Math.cos((rotateY * Math.PI) / 180) * 0.5 + 0.5;
  const zIndex = Math.round(opacity * 100);

  return (
    <div
      className="absolute top-0 left-0 w-[300px] transition-transform duration-500"
      style={{
        transform: `rotateY(${rotateY}deg) translateZ(${translateZ}px) translateX(${translateX}px) scale(${scale})`,
        opacity,
        zIndex,
        transformStyle: "preserve-3d",
      }}
    >
      <div className="bg-[#01375b] text-white rounded-lg p-6 shadow-lg flex flex-col justify-between w-full h-full hover:scale-105 transition-all duration-300">
        {/* Top Section */}
        <div>
          <div className="flex items-center mb-4 text-yellow-400">
            {[...Array(property.rating || 5)].map((_, i) => (
              <FaStar key={i} className="star-pulse" />
            ))}
          </div>
          <h2 className="text-xl font-semibold mb-2">{property.name}</h2>
          <p className="text-gray-400 mb-6">{property.review}</p>
        </div>

        {/* Bottom Section */}
        <div className="flex items-center justify-between mt-auto">
          {/* Avatar */}
          <img
            className="w-12 h-12 bg-gray-500 rounded-full avatar-bounce border-2 border-white"
            src={property.image || ""}
            alt={property.reviewer}
          />

          {/* Link Section */}
          <div className="ml-4 text-sm">
            {property.mapLink ? (
              <a
                href={property.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-yellow-400"
              >
                {property.mapLink}
              </a>
            ) : (
              <p className="text-gray-500">No location provided</p>
            )}
          </div>

          {/* Google Icon */}
          <div>
            <FaGoogle className="text-gray-400 text-3xl google-icon" />
          </div>
        </div>
      </div>
    </div>
  );
};

const Testimonial = () => {
  const [active, setActive] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [testimonials, setTestimonials] = useState([]);
  const [startX, setStartX] = useState(0);
  const autoplayRef = useRef(null);
  const containerRef = useRef(null);

  const fetchTestimonials = async () => {
    try {
      const response = await axios.get(
        `${apiUrl}/api/testimonials/testimonials`
      );
      setTestimonials(response.data);
    } catch (error) {
      console.error("Error fetching testimonials", error);
    }
  };

  useEffect(() => {
    fetchTestimonials();
  }, []);

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      @keyframes starPulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.2); }
        100% { transform: scale(1); }
      }
      
      @keyframes avatarBounce {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-10px); }
      }
      
      @keyframes googleIconSpin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
      
      .star-pulse {
        animation: starPulse 2s infinite;
      }
      
      .avatar-bounce {
        animation: avatarBounce 2s infinite;
      }
      
      .google-icon {
        transition: transform 0.3s ease;
      }
      
      .google-icon:hover {
        transform: rotate(360deg) scale(1.2);
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  useEffect(() => {
    if (isAutoplay) {
      autoplayRef.current = setInterval(() => {
        setActive((prev) => (prev + 1) % testimonials.length);
      }, 3000);
    }
    return () => clearInterval(autoplayRef.current);
  }, [isAutoplay, testimonials]);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.clientX);

    // Disable text selection during drag
    document.body.style.userSelect = "none";
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;

    const diff = startX - e.clientX;
    if (Math.abs(diff) > 50) {
      setActive((prev) => {
        const next = diff > 0 ? prev + 1 : prev - 1;
        if (next < 0) return testimonials.length - 1;
        if (next >= testimonials.length) return 0;
        return next;
      });
      setIsDragging(false);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    document.body.style.userSelect = "";
  };

  const handleTouchStart = (e) => {
    setIsDragging(true);
    setStartX(e.touches[0].clientX);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;

    const diff = startX - e.touches[0].clientX;
    if (Math.abs(diff) > 50) {
      setActive((prev) => {
        const next = diff > 0 ? prev + 1 : prev - 1;
        if (next < 0) return testimonials.length - 1;
        if (next >= testimonials.length) return 0;
        return next;
      });
      setIsDragging(false);
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  return (
    <div className="relative w-full px-4 py-10 bg-gray-50 text-center overflow-hidden">
      <div className="relative text-center">
        <div className="absolute inset-0 -z-10">
          {/* Decorative Background */}
          <div className="absolute inset-0 bg-gray-900 rounded-xl blur-md" />
          <div className="absolute inset-0 bg-dotted-pattern opacity-20"></div>
        </div>

        <div className="inline-flex items-center justify-center gap-4 mb-4">
          <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-600">
            What Our Clients Say
          </h2>
        </div>

        <p className="text-gray-400 text-lg lg:text-xl max-w-3xl mx-auto">
          Read the success stories and heartfelt testimonials from our valued
          clients.
        </p>
      </div>

      <div
        ref={containerRef}
        className="relative h-[400px] perspective-1000 cursor-grab active:cursor-grabbing"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{
          perspective: "1000px",
        }}
      >
        <div className="absolute top-1/3 lg:left-[40%] -translate-x-1/2 -translate-y-1/2">
          {/* {properties.map((property, index) => (
            <PropertyCard
              key={property.id}
              property={property}
              index={index}
              active={active}
              total={properties.length}
            />
          ))} */}
          {testimonials.length > 0 ? (
            testimonials.map((property, index) => (
              <PropertyCard
                key={property.id || index}
                property={property}
                index={index}
                active={active}
                total={testimonials.length}
              />
            ))
          ) : (
            <p className="text-gray-500">Loading testimonials...</p>
          )}
        </div>
      </div>

      <div className="w-full h-[2px] mt-32 bg-gray-600" />

      <div className="flex justify-between items-center mt-4 px-4">
        <p className="text-gray-400 text-sm">
          {String(active + 1).padStart(2, "0")} of{" "}
          {String(testimonials.length).padStart(2, "0")}
        </p>

        <div className="flex gap-4 items-center">
          <button
            onClick={() => setIsAutoplay(!isAutoplay)}
            className={`p-2 rounded-full border border-gray-600 transition-colors ${
              isAutoplay ? "bg-[#01375b] text-white" : "text-[#01375b]"
            }`}
            aria-label={isAutoplay ? "Pause" : "Play"}
          >
            {isAutoplay ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            )}
          </button>

          <div className="flex gap-2">
            <button
              onClick={() => {
                setActive((prev) =>
                  prev === 0 ? testimonials.length - 1 : prev - 1
                );
                setIsAutoplay(false);
              }}
              className="p-1.5 sm:p-2 rounded-full border border-gray-600 hover:bg-[#01375b] group transition-colors text-[#01375b]"
              aria-label="Previous"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-4 h-4 sm:w-6 sm:h-6 group-hover:text-white transition-colors"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 19.5L8.25 12l7.5-7.5"
                />
              </svg>
            </button>

            <button
              onClick={() => {
                setActive((prev) => (prev + 1) % testimonials.length);
                setIsAutoplay(false);
              }}
              className="p-1.5 sm:p-2 rounded-full border border-gray-600 hover:bg-[#01375b] group transition-colors text-[#01375b]"
              aria-label="Next"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-4 h-4 sm:w-6 sm:h-6 group-hover:text-white transition-colors"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8.25 4.5l7.5 7.5-7.5 7.5"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonial;

// import React, { useState, useEffect, useRef } from "react";
// import { FaStar, FaGoogle } from "react-icons/fa";
// import axios from "axios";

// const apiUrl = import.meta.env.VITE_API_URL;

// const PropertyCard = ({ property, index, active, total }) => {
//   const rotateY = (index - active) * 60;
//   const translateZ = Math.cos((rotateY * Math.PI) / 180) * 300;
//   const translateX = Math.sin((rotateY * Math.PI) / 180) * 300;
//   const opacity = Math.cos((rotateY * Math.PI) / 180) * 0.5 + 0.5;
//   const scale = Math.cos((rotateY * Math.PI) / 180) * 0.5 + 0.5;
//   const zIndex = Math.round(opacity * 100);

//   return (
//     <div
//       className="absolute top-0 left-0 w-[300px] transition-transform duration-500"
//       style={{
//         transform: `rotateY(${rotateY}deg) translateZ(${translateZ}px) translateX(${translateX}px) scale(${scale})`,
//         opacity,
//         zIndex,
//         transformStyle: "preserve-3d",
//       }}
//     >
//       <div className="bg-[#01375b] text-white rounded-lg p-6 shadow-lg flex flex-col justify-between w-full h-full hover:scale-105 transition-all duration-300">
//         <div>
//           <div className="flex items-center mb-4 text-yellow-400">
//             {[...Array(property.rating || 5)].map((_, i) => (
//               <FaStar key={i} className="star-pulse" />
//             ))}
//           </div>
//           <h2 className="text-xl font-semibold mb-2">{property.title}</h2>
//           <p className="text-gray-400 mb-6">{property.review}</p>
//         </div>
//         <div className="flex items-center justify-between mt-auto space-x-3">
//           <div className="w-10 h-10 bg-gray-500 rounded-full avatar-bounce">
//             <img
//               className="w-full h-full rounded-full"
//               src={property.image || ""}
//               alt={property.reviewer}
//             />
//           </div>
//           <div>
//             <p className="font-medium">{property.name}</p>
//             <p className="text-gray-400 text-sm">{property.location}</p>
//           </div>
//           <a
//             href={property.mapLink || "#"}
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             <div className="text-gray-400 text-4xl google-icon">
//               <FaGoogle />
//             </div>
//           </a>
//         </div>
//       </div>
//     </div>
//   );
// };

// const Testimonial = () => {
//   const [testimonials, setTestimonials] = useState([]);
//   const [active, setActive] = useState(0);
//   const [isAutoplay, setIsAutoplay] = useState(true);
//   const autoplayRef = useRef(null);

//   // Fetch testimonials from the API
//   const fetchTestimonials = async () => {
//     try {
//       const response = await axios.get(`${apiUrl}/api/testimonials/testimonials`);
//       setTestimonials(response.data);
//     } catch (error) {
//       console.error("Error fetching testimonials", error);
//     }
//   };

//   useEffect(() => {
//     fetchTestimonials();
//   }, []);

//   // Autoplay functionality
//   useEffect(() => {
//     if (isAutoplay) {
//       autoplayRef.current = setInterval(() => {
//         setActive((prev) => (prev + 1) % testimonials.length);
//       }, 3000);
//     }
//     return () => clearInterval(autoplayRef.current);
//   }, [isAutoplay, testimonials]);

//   return (
//     <div className="relative w-full px-4 py-10 bg-gray-50 text-center overflow-hidden">
//       <div className="relative text-center">
//         <div className="absolute inset-0 -z-10">
//           {/* Decorative Background */}
//           <div className="absolute inset-0 bg-gray-900 rounded-xl blur-md" />
//         </div>

//         <div className="inline-flex items-center justify-center gap-4 mb-4">
//           <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-600">
//             What Our Clients Say
//           </h2>
//         </div>

//         <p className="text-gray-400 text-lg lg:text-xl max-w-3xl mx-auto">
//           Read the success stories and heartfelt testimonials from our valued
//           clients.
//         </p>
//       </div>

//       {/* Testimonial Cards */}
//       <div
//         className="relative h-[400px] perspective-1000 cursor-grab active:cursor-grabbing"
//         style={{
//           perspective: "1000px",
//         }}
//       >
//         <div className="absolute top-1/3 lg:left-[40%] -translate-x-1/2 -translate-y-1/2">
//           {testimonials.length > 0 ? (
//             testimonials.map((property, index) => (
//               <PropertyCard
//                 key={property.id || index}
//                 property={property}
//                 index={index}
//                 active={active}
//                 total={testimonials.length}
//               />
//             ))
//           ) : (
//             <p className="text-gray-500">Loading testimonials...</p>
//           )}
//         </div>
//       </div>

//       <div className="w-full h-[2px] mt-32 bg-gray-600" />

//       <div className="flex justify-between items-center mt-4 px-4">
//         <p className="text-gray-400 text-sm">
//           {String(active + 1).padStart(2, "0")} of{" "}
//           {String(testimonials.length).padStart(2, "0")}
//         </p>

//         <div className="flex gap-4 items-center">
//           <button
//             onClick={() => setIsAutoplay(!isAutoplay)}
//             className={`p-2 rounded-full border border-gray-600 transition-colors ${
//               isAutoplay ? "bg-[#01375b] text-white" : "text-[#01375b]"
//             }`}
//           >
//             {isAutoplay ? "Pause" : "Play"}
//           </button>
//           <button
//             onClick={() => setActive((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))}
//             className="p-2 rounded-full border border-gray-600"
//           >
//             Prev
//           </button>
//           <button
//             onClick={() => setActive((prev) => (prev + 1) % testimonials.length)}
//             className="p-2 rounded-full border border-gray-600"
//           >
//             Next
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Testimonial;
