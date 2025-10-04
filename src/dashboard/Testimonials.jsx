import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Plus,
  Frown,
  Edit3,
  Trash2,
  ImageOff,
  User,
  MessageSquare,
  MapPin,
  Camera,
  Star,
  Image as ImageIcon,
  Settings,
  CheckCircle,
  XCircle,
  AlertTriangle,
  X,
} from "lucide-react";

const apiUrl = import.meta.env.VITE_API_URL;

// Error Boundary Component
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Error caught by ErrorBoundary:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex items-center justify-center h-screen">
          <h1 className="text-2xl font-bold text-gray-700">
            Something went wrong. Please try refreshing the page.
          </h1>
        </div>
      );
    }
    return this.props.children;
  }
}

const Notification = ({ type, message, onClose }) => {
  return (
    <div className="fixed top-4 inset-x-0 flex justify-center z-50 px-4 animate-slide-in-top">
      <div
        className={`
          relative 
          w-full 
          max-w-md 
          px-6 
          py-4 
          rounded-xl 
          shadow-xl 
          border 
          backdrop-blur-lg 
          bg-opacity-90 
          transition-all 
          duration-500 
          animate-fade-in
          ${
            type === "success"
              ? "bg-green-50/80 border-green-200/50"
              : "bg-red-50/80 border-red-200/50"
          }
        `}
      >
        <div className="flex items-center space-x-4">
          {/* Animated Icon Container */}
          <div
            className={`
              p-3 
              rounded-full 
              ${type === "success" ? "bg-green-100/50" : "bg-red-100/50"} 
              animate-pulse-soft
            `}
          >
            {type === "success" ? (
              <CheckCircle
                size={28}
                className={`
                  text-green-600 
                  drop-shadow-md 
                  transition-transform 
                  group-hover:scale-110
                `}
              />
            ) : (
              <XCircle
                size={28}
                className={`
                  text-red-600 
                  drop-shadow-md 
                  transition-transform 
                  group-hover:scale-110
                `}
              />
            )}
          </div>

          {/* Message */}
          <div className="flex-grow">
            <span
              className={`
                text-base 
                font-medium 
                ${type === "success" ? "text-green-800" : "text-red-800"}
              `}
            >
              {message}
            </span>
          </div>

          {/* Close Button */}
          <button
            onClick={onClose}
            className={`
              p-2 
              rounded-full 
              hover:bg-gray-100 
              transition-all 
              duration-300 
              focus:outline-none 
              group
            `}
          >
            <X
              size={20}
              className={`
                text-gray-500 
                group-hover:text-gray-700 
                transition-colors
              `}
            />
          </button>
        </div>

        {/* Gradient Timer Animation */}
        <div
          className={`
            absolute 
            bottom-0 
            left-0 
            h-1 
            w-full 
            rounded-b-xl 
            ${
              type === "success"
                ? "bg-gradient-to-r from-green-400 to-green-600"
                : "bg-gradient-to-r from-red-400 to-red-600"
            }
          `}
          style={{
            animation: "timerAnimation 3s linear forwards",
          }}
        />
      </div>

      <style jsx>{`
        @keyframes timerAnimation {
          from {
            width: 100%;
          }
          to {
            width: 0%;
          }
        }

        @keyframes pulse-soft {
          0%,
          100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }

        @keyframes slide-in-top {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .animate-pulse-soft {
          animation: pulse-soft 2s ease-in-out infinite;
        }

        .animate-slide-in-top {
          animation: slide-in-top 0.5s ease-out forwards;
        }

        .animate-fade-in {
          animation: fade-in 0.5s ease-in forwards;
        }
      `}</style>
    </div>
  );
};
const ConfirmationModal = ({ isOpen, onClose, onConfirm, message }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 backdrop-blur-sm animate-fadeIn">
      <div className="relative bg-white dark:bg-[#01375b] p-10 rounded-2xl shadow-2xl w-[500px] border border-gray-200 dark:border-gray-700 transform transition-all duration-300 origin-center hover:scale-[1.02] focus:outline-none">
        <button
          className="absolute top-6 right-6 text-gray-400 dark:text-gray-300 hover:text-gray-600 dark:hover:text-white transition-colors rounded-full p-1 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
          onClick={onClose}
          aria-label="Close modal"
        >
          <XCircle size={28} strokeWidth={1.5} />
        </button>

        <div className="flex flex-col items-center space-y-6 text-center">
          <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-full animate-bounce">
            <AlertTriangle
              size={56}
              className="text-yellow-500 dark:text-yellow-400"
              strokeWidth={1.5}
            />
          </div>

          <div className="space-y-3">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 tracking-tight">
              Confirm Action
            </h2>
            <p className="text-gray-600 dark:text-gray-300 max-w-md mx-auto leading-relaxed">
              {message}
            </p>
          </div>
        </div>

        <div className="flex justify-center space-x-4 mt-8">
          <button
            className="px-8 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-lg font-medium shadow-md hover:bg-gray-200 dark:hover:bg-gray-600 transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            className="px-8 py-3 bg-red-500 text-white rounded-lg font-medium shadow-lg hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-700 transition-all flex items-center space-x-2 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
            onClick={onConfirm}
          >
            <CheckCircle size={20} strokeWidth={2} />
            <span>Confirm</span>
          </button>
        </div>
      </div>
    </div>
  );
};

const Testimonials = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isErrorDialogOpen, setIsErrorDialogOpen] = useState(false);
  const [notification, setNotification] = useState(null); // For managing notifications
  const [confirmationModal, setConfirmationModal] = useState({
    isOpen: false,
    message: "",
    onConfirm: null,
  });
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    review: "",
    mapLink: "",
    rating: 0,
    image: null,
  });
  const [testimonials, setTestimonials] = useState([]);
  const [currentId, setCurrentId] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const fetchTestimonials = async () => {
    try {
      const response = await axios.get(
        `${apiUrl}/api/testimonials/testimonials`
      );
      setTestimonials(response.data);
    } catch (error) {
      showNotification(
        "error",
        "Failed to fetch testimonials. Please try again."
      );
    }
  };

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const showNotification = (type, message) => {
    setNotification({ type, message });
    setTimeout(() => {
      setNotification(null);
    }, 3000);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const formDataToSend = new FormData();
    formDataToSend.append("name", formData.name);
    formDataToSend.append("review", formData.review);
    formDataToSend.append("mapLink", formData.mapLink);
    formDataToSend.append("rating", formData.rating);
    if (formData.image) {
      formDataToSend.append("image", formData.image);
    }

    try {
      if (isEditing) {
        await axios.put(
          `${apiUrl}/api/testimonials/update/${currentId}`,
          formDataToSend,
          {
            headers: { "Content-Type": "multipart/form-data" },
          }
        );
        showNotification("success", "Testimonial updated successfully!");
      } else {
        await axios.post(`${apiUrl}/api/testimonials/add`, formDataToSend, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        showNotification("success", "Testimonial added successfully!");
      }
      fetchTestimonials();
      setIsDialogOpen(false);
      setIsEditing(false);
      setCurrentId(null);
      setFormData({
        name: "",
        review: "",
        mapLink: "",
        rating: 0,
        image: null,
      });
    } catch (error) {
      showNotification(
        "error",
        "Error submitting the testimonial. Please try again."
      );
    }
  };

  const handleDelete = (id) => {
    setConfirmationModal({
      isOpen: true,
      message: "Are you sure you want to delete this testimonial?",
      onConfirm: async () => {
        try {
          await axios.delete(`${apiUrl}/api/testimonials/delete/${id}`);
          fetchTestimonials();
          showNotification("success", "Testimonial deleted successfully!");
          setConfirmationModal({ isOpen: false, message: "", onConfirm: null });
        } catch (error) {
          showNotification(
            "error",
            "Error deleting the testimonial. Please try again."
          );
        }
      },
    });
  };

  const handleEdit = (testimonial) => {
    setFormData({
      name: testimonial.name,
      review: testimonial.review,
      mapLink: testimonial.mapLink,
      rating: testimonial.rating,
      image: null,
    });
    setCurrentId(testimonial._id);
    setIsEditing(true);
    setIsDialogOpen(true);
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({
          ...formData,
          image: file,
          imagePreview: reader.result,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const currentTestimonials = testimonials.slice(startIndex, endIndex);

  return (
    <div className="container mx-auto p-5">
      {notification && (
        <Notification
          type={notification.type}
          message={notification.message}
          onClose={() => setNotification(null)}
        />
      )}

      <ConfirmationModal
        isOpen={confirmationModal.isOpen}
        message={confirmationModal.message}
        onClose={() =>
          setConfirmationModal({ isOpen: false, message: "", onConfirm: null })
        }
        onConfirm={confirmationModal.onConfirm}
      />
      <ErrorBoundary>
        <div className="flex justify-between items-center mb-5">
          <button
            className="group relative flex items-center justify-center gap-2 
  bg-white
  text-black
  px-6 py-2.5 rounded-lg
  shadow-sm hover:shadow-md
  transform hover:scale-105
  focus:outline-none focus:ring-4 focus:ring-gray-300/50
  transition-all duration-300
  font-medium text-sm
  active:scale-95
  overflow-hidden border border-gray-300"
            onClick={() => {
              setIsDialogOpen(true);
              setIsEditing(false);
              setFormData({
                name: "",
                review: "",
                mapLink: "",
                rating: 0,
                image: null,
              });
            }}
          >
            {/* Subtle animated gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-amber-400/10 via-transparent to-amber-400/10 opacity-0 group-hover:opacity-50 transition-opacity duration-500"></div>

            {/* Icon with hover animation */}
            <Plus
              size={18}
              className="text-amber-500 dark:text-amber-400 transition-transform group-hover:rotate-90 group-hover:scale-110 duration-300"
            />

            {/* Text with hover animation */}
            <span className="relative transition-transform duration-300 group-hover:translate-x-1 group-hover:text-amber-500 dark:group-hover:text-amber-400">
              Add New
            </span>

            {/* Subtle border glow on hover */}
            <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-amber-500/50 transition-all duration-300"></div>
          </button>

          <div className="flex items-center gap-4">
            <select
              className="bg-gradient-to-br from-gray-50 via-white to-gray-100
    text-gray-700 
    px-4 py-2 rounded-lg 
    shadow-sm hover:shadow-md
    focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50
    border border-gray-300
    transition-all duration-300
    font-medium text-sm"
              value={pageSize}
              onChange={(e) => {
                setPageSize(parseInt(e.target.value, 10));
                setCurrentPage(1);
              }}
            >
              <option value={10}>10 / page</option>
              <option value={20}>20 / page</option>
              <option value={50}>50 / page</option>
              <option value={100}>100 / page</option>
            </select>
          </div>
        </div>

        {testimonials.length === 0 ? (
          <div className="flex items-center justify-center min-h-[300px] w-full">
            <div className="text-center p-6 max-w-md">
              <div className="bg-gray-100 rounded-full p-4 inline-block mb-4 animate-bounce">
                <Frown size={40} className="text-gray-500 opacity-70" />
              </div>
              <h3 className="text-xl font-medium text-gray-800 mb-2">
                No Testimonials
              </h3>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border rounded-lg shadow-lg overflow-hidden bg-white">
              <thead className="bg-gradient-to-r from-gray-50 via-gray-100 to-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left font-bold text-gray-700 border-b">
                    <div className="flex items-center gap-2">
                      <User size={18} className="text-blue-500" /> Name
                    </div>
                  </th>
                  <th className="px-6 py-4 text-left font-bold text-gray-700 border-b">
                    <div className="flex items-center gap-2">
                      <MessageSquare size={18} className="text-green-500" />{" "}
                      Review
                    </div>
                  </th>
                  <th className="px-6 py-4 text-left font-bold text-gray-700 border-b">
                    <div className="flex items-center gap-2">
                      <MapPin size={18} className="text-purple-500" /> Map Link
                    </div>
                  </th>
                  <th className="px-6 py-4 text-left font-bold text-gray-700 border-b">
                    <div className="flex items-center gap-2">
                      <Star size={18} className="text-yellow-500" /> Rating
                    </div>
                  </th>
                  <th className="px-6 py-4 text-left font-bold text-gray-700 border-b">
                    <div className="flex items-center gap-2">
                      <ImageIcon size={18} className="text-red-500" /> Image
                    </div>
                  </th>
                  <th className="px-6 py-4 text-center font-bold text-gray-700 border-b">
                    <div className="flex items-center justify-center gap-2">
                      <Settings size={18} className="text-teal-500" /> Actions
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {currentTestimonials.map((test) => (
                  <tr
                    key={test._id}
                    className="hover:bg-gradient-to-r from-gray-50 via-gray-100 to-gray-50 transition-all duration-300"
                  >
                    <td className="px-6 py-4 border-b text-gray-800">
                      {test.name}
                    </td>
                    <td className="px-6 py-4 border-b text-gray-800 truncate">
                      {test.review.length > 50
                        ? `${test.review.slice(0, 50)}...`
                        : test.review}
                    </td>
                    <td className="px-6 py-4 border-b text-blue-600 underline">
                      <a
                        href={test.mapLink}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {test.mapLink.length > 30
                          ? `${test.mapLink.slice(0, 30)}...`
                          : test.mapLink}
                      </a>
                    </td>
                    <td className="px-6 py-4 border-b">
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            size={16}
                            className={
                              test.rating >= star
                                ? "text-yellow-400"
                                : "text-gray-300"
                            }
                          />
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4 border-b">
                      {test.image ? (
                        <img
                          src={test.image}
                          alt="Testimonial"
                          className="w-12 h-12 rounded-full shadow-sm border border-gray-300"
                        />
                      ) : (
                        <div className="flex justify-center items-center w-12 h-12 bg-gray-100 rounded-full border border-gray-300 shadow-sm">
                          <ImageOff size={20} className="text-gray-400" />
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-8 border-b flex gap-4 items-center justify-center">
                      <button
                        className="text-blue-500 hover:text-blue-600 transition duration-200"
                        onClick={() => handleEdit(test)}
                      >
                        <Edit3 size={20} />
                      </button>
                      <button
                        className="text-red-500 hover:text-red-600 transition duration-200"
                        onClick={() => handleDelete(test._id)}
                      >
                        <Trash2 size={20} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="flex justify-center mt-6">
          {[...Array(Math.ceil(testimonials.length / pageSize)).keys()].map(
            (num) => (
              <button
                key={num}
                onClick={() => handlePageChange(num + 1)}
                className={`mx-1 px-4 py-2 rounded-lg shadow-md ${
                  currentPage === num + 1
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                {num + 1}
              </button>
            )
          )}
        </div>

        {isDialogOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-8 rounded-2xl shadow-2xl w-[400px]">
              <h2 className="text-2xl font-semibold mb-6 text-center text-gray-800">
                {isEditing ? "Edit Testimonial" : "Add Testimonial"}
              </h2>
              <form onSubmit={handleSubmit}>
                {/* Name Field */}
                <div className="mb-4 relative">
                  <label className="block text-gray-700 font-medium mb-2">
                    Name
                  </label>
                  <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 shadow-sm focus-within:ring-2 focus-within:ring-indigo-500">
                    <input
                      type="text"
                      className="flex-1 border-none outline-none focus:ring-0 text-gray-700 placeholder-gray-400"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="Enter name"
                      required
                    />
                    <span className="text-gray-400">
                      <User size={18} />
                    </span>
                  </div>
                </div>

                {/* Review Field */}
                <div className="mb-4 relative">
                  <label className="block text-gray-700 font-medium mb-2">
                    Review
                  </label>
                  <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 shadow-sm focus-within:ring-2 focus-within:ring-indigo-500">
                    <textarea
                      className="flex-1 border-none outline-none focus:ring-0 text-gray-700 placeholder-gray-400 resize-none"
                      value={formData.review}
                      onChange={(e) =>
                        setFormData({ ...formData, review: e.target.value })
                      }
                      placeholder="Write a review"
                      required
                    />
                    <span className="text-gray-400">
                      <MessageSquare size={18} />
                    </span>
                  </div>
                </div>

                {/* Map Link Field */}
                <div className="mb-4 relative">
                  <label className="block text-gray-700 font-medium mb-2">
                    Map Link
                  </label>
                  <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 shadow-sm focus-within:ring-2 focus-within:ring-indigo-500">
                    <input
                      type="text"
                      className="flex-1 border-none outline-none focus:ring-0 text-gray-700 placeholder-gray-400"
                      value={formData.mapLink}
                      onChange={(e) =>
                        setFormData({ ...formData, mapLink: e.target.value })
                      }
                      placeholder="Enter map link"
                      required
                    />
                    <span className="text-gray-400">
                      <MapPin size={18} />
                    </span>
                  </div>
                </div>

                {/* Rating Field */}
                <div className="mb-4">
                  <label className="block text-gray-700 font-medium mb-2">
                    Rating
                  </label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        className={`w-8 h-8 text-gray-400 hover:text-yellow-400 ${
                          formData.rating >= star ? "text-yellow-400" : ""
                        }`}
                        onClick={() =>
                          setFormData({ ...formData, rating: star })
                        }
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>

                {/* Image Field */}

                <div className="mb-6 relative">
                  <label className="block text-gray-700 font-medium mb-2">
                    Image
                  </label>
                  <div
                    className={`flex flex-col items-center justify-center border border-dashed rounded-lg px-4 py-6 shadow-sm focus-within:ring-2 focus-within:ring-indigo-500 transition`}
                    onDragOver={(e) => {
                      e.preventDefault();
                      e.currentTarget.classList.add(
                        "border-indigo-500",
                        "bg-indigo-50"
                      );
                    }}
                    onDragLeave={(e) => {
                      e.currentTarget.classList.remove(
                        "border-indigo-500",
                        "bg-indigo-50"
                      );
                    }}
                    onDrop={(e) => {
                      e.preventDefault();
                      e.currentTarget.classList.remove(
                        "border-indigo-500",
                        "bg-indigo-50"
                      );
                      const file = e.dataTransfer.files[0];
                      if (file) {
                        handleFileChange({ target: { files: [file] } });
                      }
                    }}
                  >
                    <input
                      type="file"
                      className="absolute inset-0 opacity-0 cursor-pointer"
                      onChange={handleFileChange}
                    />
                    <Camera size={32} className="text-gray-400 mb-2" />
                    <p className="text-gray-500 text-sm text-center">
                      Drag & drop an image here or click to upload
                    </p>
                  </div>
                  {formData.imagePreview && (
                    <div className="mt-4 flex flex-col items-center gap-2">
                      <img
                        src={formData.imagePreview}
                        alt="Preview"
                        className="w-24 h-24 object-cover rounded-lg shadow-md"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setFormData((prevFormData) => ({
                            ...prevFormData,
                            image: null,
                            imagePreview: null,
                          }))
                        }
                        className="text-red-500 hover:text-red-600 transition flex items-center gap-1"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  )}
                </div>

                {/* Buttons */}
                <div className="flex justify-between">
                  <button
                    type="button"
                    className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg shadow-sm hover:bg-gray-400 transition"
                    onClick={() => setIsDialogOpen(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-2 rounded-lg shadow-lg hover:from-blue-700 hover:to-indigo-700 transition"
                  >
                    {isEditing ? "Update" : "Add"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {isErrorDialogOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <h2 className="text-xl font-semibold text-red-500 mb-4">Error</h2>
              <p className="text-gray-700 mb-6">{errorMessage}</p>
              <button
                className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-lg shadow-lg hover:from-blue-700 hover:to-indigo-700"
                onClick={() => setIsErrorDialogOpen(false)}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </ErrorBoundary>
    </div>
  );
};

export default Testimonials;
