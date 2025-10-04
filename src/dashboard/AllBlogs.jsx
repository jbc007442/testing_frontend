import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Trash2,
  Edit,
  BookOpen,
  Sparkles,
  Clock,
  Calendar,
  FileText,
  X,
} from "lucide-react";

const apiUrl = import.meta.env.VITE_API_URL;

const Toast = ({ message, type = "success", duration = 3000, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div
      className={`fixed top-6 right-6 z-50 px-6 py-4 rounded-xl shadow-lg flex items-start space-x-4 text-white transform 
        ${
          type === "success"
            ? "bg-gradient-to-r from-green-500 to-green-700"
            : type === "error"
            ? "bg-gradient-to-r from-red-500 to-red-700"
            : "bg-gradient-to-r from-blue-500 to-blue-700"
        } 
        animate-toast-in`}
    >
      {/* Close Button */}
      <button
        className="absolute top-3 right-3 text-white hover:text-neutral-200 focus:outline-none"
        onClick={onClose}
        aria-label="Close"
      >
        <X className="w-5 h-5" />
      </button>

      {/* Icon */}
      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-white/20">
        {type === "success" ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-6 h-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        ) : type === "error" ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-6 h-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-6 h-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13 16h-1v-4h-1m0-4h.01M12 2a10 10 0 100 20 10 10 0 000-20z"
            />
          </svg>
        )}
      </div>

      {/* Message */}
      <div className="flex-grow">
        <p className="text-base font-semibold">{message}</p>
      </div>

      {/* Progress Bar */}
      <div
        className="absolute bottom-0 left-0 h-1 bg-white/50 rounded-full animate-progress"
        style={{ animationDuration: `${duration}ms` }}
      ></div>
    </div>
  );
};

const useToast = () => {
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = "success", duration = 3000) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type, duration }]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, duration + 500); // Extra time for animation to finish
  };

  const ToastContainer = () => (
    <div className="fixed top-6 right-6 space-y-4 z-50">
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          duration={toast.duration}
          onClose={() =>
            setToasts((prev) => prev.filter((t) => t.id !== toast.id))
          }
        />
      ))}
    </div>
  );

  return { addToast, ToastContainer };
};

const AllBlogs = () => {
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [blogToDelete, setBlogToDelete] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const { addToast, ToastContainer } = useToast(); // Initialize the toast hook

  useEffect(() => {
    const getData = async () => {
      try {
        const response = await fetch(`${apiUrl}/api/blogs/blogs`);
        const data = await response.json();
        setBlogs(data);
      } catch (error) {
        console.error(`Error Fetching Data: ${error}`);
        addToast("Failed to fetch blogs. Please try again.", "error");
      }
    };
    getData();
  }, []);

  const truncateText = (text, length) => {
    if (!text) return "";
    if (text.length <= length) return text;
    return text.substring(0, length) + "...";
  };

  const showDeleteConfirm = (id) => {
    setBlogToDelete(id);
    setIsModalVisible(true);
  };

  const handleDelete = async () => {
    try {
      const response = await fetch(
        `${apiUrl}/api/blogs/delete/${blogToDelete}`,
        {
          method: "DELETE",
        }
      );
      if (response.ok) {
        setBlogs(blogs.filter((blog) => blog._id !== blogToDelete));
        addToast("Blog deleted successfully!", "success");
      } else {
        addToast("Failed to delete blog. Please try again.", "error");
        throw new Error("Failed to delete blog");
      }
    } catch (error) {
      console.error("Error deleting blog", error);
      addToast("An error occurred. Please try again.", "error");
    } finally {
      setIsModalVisible(false);
      setBlogToDelete(null);
    }
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    setBlogToDelete(null);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handlePageSizeChange = (size) => {
    setPageSize(size);
    setCurrentPage(1);
  };

  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedBlogs = blogs.slice(startIndex, endIndex);

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-neutral-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <ToastContainer />
        <div className="text-center mb-16 space-y-6">
          {/* Title Section */}
          <div className="flex flex-col items-center space-y-3">
            {/* Icon */}
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-full blur-xl opacity-20"></div>
              <div className="relative bg-gradient-to-r from-indigo-500 to-blue-500 p-3 rounded-full text-white shadow-lg">
                <BookOpen className="w-10 h-10" />
              </div>
            </div>

            {/* Title */}
            <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-neutral-800 via-neutral-700 to-neutral-900 tracking-tight">
              Curated Blog Collection
            </h1>
          </div>

          {/* Subtitle Section */}
          <p className="mt-4 text-lg text-neutral-600 max-w-3xl mx-auto flex items-center justify-center space-x-3">
            <Sparkles className="w-6 h-6 text-indigo-500" />
            <span>
              Explore our meticulously crafted blog entries, each a testament to
              creativity and insight.
            </span>
          </p>
        </div>

        {/* Pagination and Controls */}
        <div className="mb-8 flex flex-wrap justify-between items-center gap-4">
          {/* Page Size Dropdown */}
          <div className="relative inline-block">
            <select
              value={pageSize}
              onChange={(e) => handlePageSizeChange(Number(e.target.value))}
              className="appearance-none bg-neutral-100 border border-neutral-300 rounded-lg pl-4 pr-8 py-2 text-sm text-neutral-700 
                 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300 shadow-md hover:shadow-lg hover:border-blue-500"
            >
              <option value={10}>10 per page</option>
              <option value={20}>20 per page</option>
              <option value={50}>50 per page</option>
              <option value={100}>100 per page</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-neutral-500">
              <svg
                className="fill-current h-4 w-4"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
              >
                <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
              </svg>
            </div>
          </div>

          {/* Pagination Controls */}
          <div className="flex items-center space-x-2">
            {/* Previous Button */}
            <button
              disabled={currentPage === 1}
              onClick={() => handlePageChange(currentPage - 1)}
              className={`flex items-center px-3 py-2 rounded-lg font-medium text-xs shadow-md transition-all 
                  ${
                    currentPage === 1
                      ? "bg-neutral-200 text-neutral-500 cursor-not-allowed"
                      : "bg-gradient-to-r from-indigo-500 to-indigo-700 text-white hover:shadow-lg hover:scale-105 active:scale-95"
                  }`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              <span className="ml-1">Previous</span>
            </button>

            {/* Current Page Display */}
            <div className="bg-neutral-100 px-3 py-2 rounded-lg text-neutral-700 font-semibold text-sm">
              Page {currentPage}
            </div>

            {/* Next Button */}
            <button
              disabled={endIndex >= blogs.length}
              onClick={() => handlePageChange(currentPage + 1)}
              className={`flex items-center px-3 py-2 rounded-lg font-medium text-xs shadow-md transition-all 
                  ${
                    endIndex >= blogs.length
                      ? "bg-neutral-200 text-neutral-500 cursor-not-allowed"
                      : "bg-gradient-to-r from-indigo-500 to-indigo-700 text-white hover:shadow-lg hover:scale-105 active:scale-95"
                  }`}
            >
              <span className="mr-1">Next</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {paginatedBlogs.map((blog) => (
            <div
              key={blog._id}
              className="bg-gradient-to-br from-white via-gray-100 to-gray-200 rounded-3xl overflow-hidden shadow-lg group transform transition duration-700 hover:scale-105 hover:shadow-2xl border border-neutral-300"
            >
              {/* Image Section */}
              <Link
                to={`/blogs/${blog.slug}`}
                className="relative block overflow-hidden rounded-t-3xl"
              >
                <img
                  src={blog.blogimg}
                  alt={blog.projecttitle}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500"></div>
              </Link>

              {/* Content Section */}
              <div className="p-6 space-y-5 bg-white rounded-b-3xl">
                {/* Blog Title */}
                <h3 className="text-2xl font-bold text-neutral-900 hover:text-neutral-700 transition-colors duration-300">
                  <Link to={`/blogs/${blog.slug}`}>{blog.projecttitle}</Link>
                </h3>

                {/* Metadata */}
                <div className="flex items-center space-x-6 text-neutral-600 text-sm">
                  <div className="flex items-center space-x-2">
                    <Clock className="w-5 h-5 text-neutral-500" />
                    <span>{blog.readingTime}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-5 h-5 text-neutral-500" />
                    <span>{blog.date}</span>
                  </div>
                </div>

                {/* Description */}
                <div className="flex items-start space-x-3 text-neutral-700">
                  <FileText className="w-6 h-6 flex-shrink-0 text-neutral-500" />
                  <p className="line-clamp-3">
                    {truncateText(blog.headingOne, 150)}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-between items-center mt-4 space-x-2">
                  {/* Edit Button */}
                  <Link
                    to={`/dashboard/Editblogs/${blog._id}`}
                    className="group relative px-4 py-2 overflow-hidden rounded-lg 
      bg-gradient-to-r from-indigo-500  to-indigo-900 
      text-white shadow-lg transition-all duration-300 
      hover:shadow-[0_0_20px_rgba(128,0,255,0.4)] hover:scale-105 active:scale-95 
      flex items-center space-x-2"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                    <Edit className="w-4 h-4 transition-transform duration-200 group-hover:-rotate-12" />
                    <span className="font-medium tracking-wide text-xs">
                      Edit
                    </span>
                  </Link>

                  {/* Delete Button */}
                  <button
                    onClick={() => showDeleteConfirm(blog._id)}
                    className="group relative px-4 py-2 overflow-hidden rounded-lg 
      bg-gradient-to-br from-red-600 to-red-800 
      text-white shadow-lg transition-all duration-300 
      hover:shadow-[0_0_20px_rgba(255,0,0,0.4)] hover:scale-105 active:scale-95 
      flex items-center space-x-2"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                    <Trash2 className="w-4 h-4 transition-transform duration-200 group-hover:rotate-12" />
                    <span className="font-medium tracking-wide text-xs">
                      Delete
                    </span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Delete Confirmation Modal */}
        {isModalVisible && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
              <div className="flex justify-center mb-6">
                <Trash2 className="w-16 h-16 text-red-600 opacity-70" />
              </div>
              <h3 className="text-2xl font-bold text-center text-neutral-900 mb-4">
                Confirm Deletion
              </h3>
              <p className="text-center text-neutral-600 mb-8">
                Are you absolutely certain you want to permanently remove this
                blog entry?
              </p>
              <div className="flex justify-center space-x-4">
                <button
                  onClick={handleCancel}
                  className="group relative px-6 py-3 bg-transparent border-2 border-neutral-300 text-neutral-800 rounded-full overflow-hidden transition-all duration-500 hover:border-neutral-500 hover:text-neutral-900 shadow-lg hover:shadow-xl"
                >
                  <span className="relative z-10 transition-colors duration-300 group-hover:text-neutral-900">
                    Cancel
                  </span>
                  <span className="absolute inset-0 transform -translate-x-full bg-neutral-200 opacity-20 transition-all duration-500 group-hover:translate-x-0 z-0" />
                </button>

                <button
                  onClick={handleDelete}
                  className="group relative px-6 py-3 bg-red-600 text-white rounded-full overflow-hidden transition-all duration-500 hover:bg-red-700 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
                >
                  <div className="flex items-center space-x-2 relative z-10">
                    <Trash2 className="w-5 h-5 transition-transform duration-300 group-hover:rotate-12" />
                    <span>Delete</span>
                  </div>
                  <span className="absolute inset-0 bg-white/20 opacity-0 transition-opacity duration-300 group-hover:opacity-20 z-0" />
                  <div className="absolute bottom-0 left-1/2 w-0 h-1 bg-red-800 transition-all duration-500 group-hover:w-full group-hover:left-0" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AllBlogs;
