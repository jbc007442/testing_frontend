import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ReactQuill from "react-quill";
import {
  FileText,
  Calendar,
  Hash,
  Image,
  Code,
  Link2,
  BookOpen,
  PenTool,
} from "lucide-react";
import "react-quill/dist/quill.snow.css";

const Toast = ({ message, type, onClose }) => (
  <div
    className={`fixed top-6 right-6 z-50 px-6 py-3 rounded-lg shadow-lg flex items-center space-x-4 text-white transform 
      ${
        type === "success"
          ? "bg-gradient-to-r from-green-400 to-green-600"
          : "bg-gradient-to-r from-red-400 to-red-600"
      } 
      animate-toast-in`}
  >
    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-white/30">
      {type === "success" ? (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="w-5 h-5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M5 13l4 4L19 7"
          />
        </svg>
      ) : (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="w-5 h-5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      )}
    </div>

    <p className="text-sm font-semibold">{message}</p>

    <button
      className="ml-4 text-white/80 hover:text-white focus:outline-none"
      onClick={onClose}
    >
      ✕
    </button>
  </div>
);

// useToast Hook
const useToast = () => {
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = "success", duration = 3000) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, duration);
  };

  const ToastContainer = () => (
    <div className="fixed top-6 right-6 z-50 space-y-4">
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          onClose={() =>
            setToasts((prev) => prev.filter((t) => t.id !== toast.id))
          }
        />
      ))}
    </div>
  );

  return { addToast, ToastContainer };
};

const EditBlogs = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { addToast, ToastContainer } = useToast();
  // Blog form data
  const [content, setContent] = useState(""); // For ReactQuill editor
  const [input, setInput] = useState({
    name: "",
    slug: "",
    projecttitle: "",
    projecttitledesc: "",
    date: "",
    readingTime: "",
    headingOne: "",
    summary: "",
    blogimg: null,
    singleblogimg: null,
    metatitle: "",
    metadescription: "",
    metakeywords: "",
    canonical: "",
    metaschema: "",
  });

  // Fetch blog details
  useEffect(() => {
    const fetchBlog = async () => {
      if (!id) {
        console.error("Blog ID is missing");
        return;
      }
      try {
        const apiUrl = import.meta.env.VITE_API_URL;
        const response = await fetch(`${apiUrl}/api/blogs/blog/${id}`);
        if (!response.ok) {
          throw new Error("Failed to fetch blog details");
        }
        const blogData = await response.json();
        setInput({
          name: blogData.name || "",
          slug: blogData.slug || "",
          projecttitle: blogData.projecttitle || "",
          projecttitledesc: blogData.projecttitledesc || "",
          date: blogData.date || "",
          readingTime: blogData.readingTime || "",
          headingOne: blogData.headingOne || "",
          summary: blogData.summary || "",
          blogimg: null,
          singleblogimg: null,
          metatitle: blogData.metatitle || "",
          metadescription: blogData.metadescription || "",
          metakeywords: blogData.metakeywords || "",
          canonical: blogData.canonical || "",
          metaschema: blogData.metaschema || "",
        });
        setContent(blogData.headingOnedesc || "");
      } catch (error) {
        console.error("Error fetching blog:", error);
        alert("Failed to load blog data. Please try again later.");
      }
    };

    fetchBlog();
  }, [id]);

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    const slugify = (text) =>
      text
        .toLowerCase()
        .replace(/\s+/g, "-")
        .replace(/[^\w\-]+/g, "");

    if (name === "name" || name === "projecttitle") {
      setInput((prevInput) => ({
        ...prevInput,
        [name]: value,
        slug: slugify(value),
      }));
    } else {
      setInput((prevInput) => ({
        ...prevInput,
        [name]: value,
      }));
    }
  };

  // Handle file uploads
  const handleFileChange = (e) => {
    const { name, files } = e.target;
    if (files.length > 0) {
      setInput((prevInput) => ({
        ...prevInput,
        [name]: files[0],
      }));
    }
  };

  // Submit form
  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   const formData = new FormData();
  //   Object.entries(input).forEach(([key, value]) => {
  //     formData.append(key, value);
  //   });
  //   formData.append("headingOnedesc", content);

  //   try {
  //     const apiUrl = import.meta.env.VITE_API_URL;
  //     const response = await fetch(`${apiUrl}/api/blogs/update/${id}`, {
  //       method: "PATCH",
  //       body: formData,
  //     });
  //     if (!response.ok) {
  //       throw new Error("Failed to update blog");
  //     }
  //     alert("Blog updated successfully!");
  //     navigate("/dashboard/AllBlogs");
  //   } catch (error) {
  //     console.error("Failed to update blog:", error);
  //     alert("Failed to update blog. Please try again.");
  //   }
  // };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    Object.entries(input).forEach(([key, value]) => {
      formData.append(key, value);
    });
    formData.append("headingOnedesc", content);

    try {
      const apiUrl = import.meta.env.VITE_API_URL;
      const response = await fetch(`${apiUrl}/api/blogs/update/${id}`, {
        method: "PATCH",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to update blog");
      }

      // Show success toast
      addToast("Blog updated successfully!", "success");

      // Redirect after a short delay
      setTimeout(() => navigate("/dashboard/AllBlogs"), 2000);
    } catch (error) {
      console.error("Failed to update blog:", error);

      // Show error toast
      addToast("Failed to update blog. Please try again.", "error");
    }
  };

  return (
    <div className="max-w-7xl mx-auto my-12 px-12 pb-12  border border-gray-100 relative overflow-y-auto h-[80vh] bg-white">
      <ToastContainer />
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/20 to-indigo-50/20 -z-10 opacity-50"></div>

      {/* Header Section */}
      <div className="flex flex-row items-center justify-center space-x-4 w-full p-4 sticky top-0 z-30 bg-white overflow-hidden">
        {/* Icon Animation */}
        <div className="flex">
          <PenTool className="w-12 h-12 text-black animate-bounce-custom opacity-20" />
        </div>

        {/* Header Title */}
        <h2 className="lg:text-5xl font-extrabold text-black bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 animate-fade-in">
          Edit Your Blog
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Input Fields */}
        {[
          { label: "Project Title", name: "projecttitle", icon: Hash },
          {
            label: "Automatically Generated Slug",
            name: "slug",
            icon: Link2,
            readonly: true,
          },
          {
            label: "Project Title Description",
            name: "projecttitledesc",
            icon: FileText,
            textarea: true,
          },
          {
            label: "Publication Date",
            name: "date",
            icon: Calendar,
            type: "date",
          },
          {
            label: "Estimated Reading Time",
            name: "readingTime",
            icon: BookOpen,
            options: ["5 min read", "10 mins read", "15 mins read"],
          },
          { label: "Main Heading", name: "headingOne", icon: FileText },
          {
            label: "Blog Summary",
            name: "summary",
            icon: Code,
            textarea: true,
          },
          { label: "Meta Title", name: "metatitle", icon: FileText },
          {
            label: "Meta Description",
            name: "metadescription",
            icon: FileText,
            textarea: true,
          },
          { label: "Meta Keywords", name: "metakeywords", icon: FileText },
          { label: "Canonical URL", name: "canonical", icon: Link2 },
          {
            label: "Meta Schema",
            name: "metaschema",
            icon: Code,
            textarea: true,
          },
        ].map(
          (
            {
              label,
              name,
              icon: Icon,
              type = "text",
              textarea,
              readonly,
              options,
            },
            idx
          ) => (
            <div key={idx} className="group relative">
              <div className="flex items-center mb-2">
                <Icon className="text-blue-500 w-5 h-5 mr-3 group-hover:text-blue-600 transition-colors" />
                <label className="text-sm font-semibold text-gray-700 group-hover:text-blue-600 transition-colors">
                  {label}
                </label>
              </div>
              <div className="relative">
                {textarea ? (
                  <textarea
                    name={name}
                    rows="3"
                    value={input[name]}
                    onChange={handleInputChange}
                    placeholder={`Enter ${label.toLowerCase()}`}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-400 focus:ring-2 focus:ring-blue-200 transition-all duration-300 ease-in-out"
                  />
                ) : options ? (
                  <select
                    name={name}
                    value={input[name]}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-400 focus:ring-2 focus:ring-blue-200 transition-all duration-300 ease-in-out"
                  >
                    <option value="" disabled>
                      Select {label}
                    </option>
                    {options.map((option, optIdx) => (
                      <option key={optIdx} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    type={type}
                    name={name}
                    value={input[name]}
                    onChange={handleInputChange}
                    readOnly={readonly}
                    placeholder={`Enter ${label.toLowerCase()}`}
                    className={`w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-400 focus:ring-2 focus:ring-blue-200 transition-all duration-300 ease-in-out ${
                      readonly ? "bg-gray-100 cursor-not-allowed" : ""
                    }`}
                  />
                )}
              </div>
            </div>
          )
        )}

        {/* File Upload Fields */}
        {[
          { label: "Blog Cover Image", name: "blogimg", icon: Image },
          { label: "Single Blog Image", name: "singleblogimg", icon: Image },
        ].map(({ label, name, icon: Icon }, idx) => (
          <div
            key={idx}
            className="group relative bg-white border border-gray-200 p-5 rounded-xl shadow-sm hover:shadow-lg transition-all"
          >
            <div className="flex items-center mb-3">
              <Icon className="text-blue-500 w-6 h-6 mr-3 group-hover:text-blue-600 transition-all" />
              <label className="text-sm font-bold text-gray-700 group-hover:text-blue-600 transition-all">
                {label}
              </label>
            </div>
            <input
              type="file"
              name={name}
              onChange={handleFileChange}
              className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
            />
            <div className="w-full px-4 py-3 text-center border-2 border-dashed border-gray-300 rounded-lg text-gray-400 hover:border-blue-400 hover:bg-blue-50 transition-all">
              <p className="text-sm">
                Drag & drop your file here, or click to select
              </p>
            </div>
          </div>
        ))}

        {/* Rich Text Editor */}
        <div className="space-y-2">
          <div className="flex items-center">
            <BookOpen className="text-blue-500 w-5 h-5 mr-3" />
            <label className="text-sm font-semibold text-gray-700">
              Heading One Description
            </label>
          </div>
          <ReactQuill
            value={content}
            onChange={setContent}
            theme="snow"
            placeholder="Write something extraordinary..."
            className="rounded-xl border-2 border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-200 transition-all duration-300"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full mt-8 py-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 text-white rounded-xl shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 ease-in-out"
        >
          Update Blog Post
        </button>
      </form>
    </div>
  );
};

export default EditBlogs;
