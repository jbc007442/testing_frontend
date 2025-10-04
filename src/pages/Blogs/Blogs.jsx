import React, { useEffect, useState } from "react";
import GlobalForm from "../../component/GlobalForm/GlobalForm";
import { Calendar, Clock, Info, Share2, Tag, BookOpen } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const apiUrl = import.meta.env.VITE_API_URL;

const PropertyCard = ({ blog }) => {
  return (
    <div className="bg-gradient-to-br from-white to-gray-100 rounded-xl shadow-lg overflow-hidden group flex transition-transform duration-300 hover:scale-105 hover:shadow-2xl border border-gray-200 h-full">
      {/* Left Image Section */}

      <div className="w-1/2 relative">
        <Link to={`/blogs/${blog.slug}`}>
          <img
            src={blog.singleblogimg}
            alt={blog.projecttitle}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110 rounded-l-xl"
          />
          {blog.title && (
            <span className="absolute top-3 left-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md">
              Featured
            </span>
          )}
        </Link>
      </div>

      {/* Right Content Section */}
      <div className="w-1/2 p-6 flex flex-col justify-between">
        {/* Title */}
        <h3 className="text-2xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
          {blog.projecttitle}
        </h3>

        {/* Description */}
        <p className="mt-3 text-sm text-gray-600 line-clamp-3 leading-relaxed">
          {blog.headingOne}
        </p>

        {/* Metadata */}
        <div className="flex items-center justify-start gap-6 mt-4 text-gray-600 text-sm">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-500 group-hover:scale-110 transition-transform" />
            <span>{blog.readingTime}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-indigo-500 group-hover:scale-110 transition-transform" />
            <span>{blog.date}</span>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-3 mt-6">
          <span className="flex items-center bg-gray-200 text-gray-800 text-xs font-medium px-3 py-1 rounded-full shadow-sm">
            <Tag className="w-4 h-4 text-gray-500 mr-2" />
            {blog.projecttitledesc}
          </span>
          <span className="flex items-center bg-gray-200 text-gray-800 text-xs font-medium px-3 py-1 rounded-full shadow-sm">
            <Tag className="w-4 h-4 text-gray-500 mr-2" />
            {blog.summary}
          </span>
        </div>

        {/* Footer with Action Buttons */}
        <div className="flex justify-between items-center mt-6 gap-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-medium rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-transform duration-300">
            <Info className="w-5 h-5" />
            Read
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-800 text-xs font-medium rounded-lg shadow-md hover:bg-gray-200 hover:text-gray-900 hover:shadow-lg hover:scale-105 transition-transform duration-300">
            <Share2 className="w-5 h-5" />
            Share
          </button>
        </div>
      </div>
    </div>
  );
};

const Blogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await fetch(`${apiUrl}/api/blogs/blogs`);
        if (!response.ok) {
          throw new Error("Failed to fetch blogs.");
        }
        const data = await response.json();
        setBlogs(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  if (loading) {
    return <div className="text-center py-8">Loading blogs...</div>;
  }

  if (error) {
    return (
      <div className="text-center py-8 text-red-500">
        Error: {error}. Please try again later.
      </div>
    );
  }

  return (
    <section className="w-full flex lg:flex-row flex-col gap-2">
      <div className="lg:w-[70%] w-full px-2">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-4xl font-extrabold text-center text-gray-800 mb-8 flex items-center justify-center gap-4">
            <span className="relative">
              <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-full blur-xl opacity-40"></div>
              <div className="bg-gradient-to-r from-indigo-500 to-indigo-600 p-4 rounded-full shadow-xl">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
            </span>
            <span className="text-transparent bg-gradient-to-r from-blue-600 via-indigo-600 to-indigo-700 bg-clip-text">
              Blog Listings
            </span>
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 gap-6">
            {blogs.map((blog) => (
              <PropertyCard key={blog.slug || blog.id} blog={blog} />
            ))}
          </div>
        </div>
      </div>
      <div className="lg:w-[30%] w-full sticky top-32 h-full">
        <GlobalForm />
      </div>
    </section>
  );
};

export default Blogs;
