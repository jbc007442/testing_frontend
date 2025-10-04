import React, { useEffect, useState, memo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  User,
  Calendar,
  Clock,
  Bookmark,
  Globe,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from "lucide-react";

const apiUrl = import.meta.env.VITE_API_URL;

const SingleBlog = () => {
  const [blog, setBlog] = useState({
    name: "",
    slug: "",
    projecttitle: "",
    projecttitledesc: "",
    date: "",
    readingTime: "",
    headingOne: "",
    headingOnedesc: "",
    summary: "",
    blogimg: null,
    singleblogimg: null,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { slug } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await axios.get(`${apiUrl}/api/blogs/slug/${slug}`);
        if (response.status === 200) {
          setBlog(response.data);
        } else {
          throw new Error("Blog not found");
        }
      } catch (err) {
        setError(err.message);
        navigate("/notfound");
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [slug, navigate]);

  // Enhanced Icon Component
  const LuxuryIcon = ({ 
    icon: Icon, 
    size = 24, 
    className = "", 
    strokeWidth = 1.5,
    hoverEffect = true 
  }) => (
    <div className={`relative inline-block ${hoverEffect ? 'group' : ''}`}>
      {hoverEffect && (
        <div className="absolute -inset-2 bg-gradient-to-br from-neutral-200/50 to-neutral-300/50 rounded-full opacity-0 group-hover:opacity-100 blur-lg transition-all duration-500"></div>
      )}
      <Icon
        size={size}
        strokeWidth={strokeWidth}
        className={`
          relative z-10 
          ${hoverEffect ? 'transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:text-opacity-100' : ''}
          text-neutral-700 text-opacity-70 hover:text-opacity-100
          ${className}
        `}
      />
    </div>
  );

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gradient-to-br from-neutral-100 to-neutral-200 font-garamond">
        <div className="text-4xl font-thin text-neutral-600 tracking-wide animate-pulse">
          Preparing Elegance...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col justify-center items-center h-screen bg-gradient-to-br from-neutral-50 to-neutral-200 font-garamond text-center">
        <h2 className="text-5xl font-light text-neutral-800 mb-6 tracking-wide">
          Content Unavailable
        </h2>
        <p className="text-xl text-neutral-600">We apologize for the inconvenience.</p>
      </div>
    );
  }

  return (
    <div className="w-full bg-gradient-to-br from-neutral-50 to-neutral-100 selection:bg-gold-100 selection:text-neutral-900 min-h-screen">
      {/* Luxurious Hero Section */}
      <div
        className="w-full h-[60vh] bg-cover bg-center relative overflow-hidden group"
        style={{
          backgroundImage: blog.singleblogimg
            ? `url(${blog.singleblogimg})`
            : "linear-gradient(135deg, #1a1a1a 0%, #4a4a4a 100%)",
          backgroundPosition: "center",
          backgroundSize: "cover"
        }}
      >
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>
        <div className="absolute inset-0 flex items-center justify-center text-white font-garamond px-6">
          <div className="max-w-5xl text-center">
            <h1 className="text-7xl font-thin tracking-wide mb-6 transform transition-all duration-700 group-hover:tracking-widest drop-shadow-2xl">
              {blog.projecttitle}
            </h1>
            <p className="text-xl font-light opacity-80 tracking-wide mb-8">
              {blog.projecttitledesc}
            </p>
            <div className="flex justify-center space-x-10 text-sm uppercase tracking-widest">
              <div className="flex items-center space-x-3 opacity-80 hover:opacity-100 transition-opacity">
                <LuxuryIcon icon={User} />
                <span>{blog.name || "Distinguished Author"}</span>
              </div>
              <div className="flex items-center space-x-3 opacity-80 hover:opacity-100 transition-opacity">
                <LuxuryIcon icon={Calendar} />
                <span>{new Date(blog.date).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center space-x-3 opacity-80 hover:opacity-100 transition-opacity">
                <LuxuryIcon icon={Clock} />
                <span>{blog.readingTime}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Luxe Content Container */}
      <div className="max-w-4xl mx-auto py-16 px-8">
        {/* Elegant Summary */}
        <div className="bg-white/90 backdrop-blur-lg rounded-3xl p-12 mb-16 shadow-2xl border border-neutral-200/50">
          <div className="flex items-center mb-8">
            <LuxuryIcon icon={Bookmark} size={32} className="mr-4" />
            <h2 className="text-4xl font-thin tracking-wide text-neutral-800">
              Essence
            </h2>
          </div>
          <p className="text-xl text-neutral-700 font-light leading-relaxed tracking-wide">
            {blog.summary}
          </p>
        </div>

        {/* Main Content */}
        <div className="bg-white/90 backdrop-blur-lg rounded-3xl p-12 shadow-2xl border border-neutral-200/50 mb-16">
          <div className="flex items-center mb-8">
            <LuxuryIcon icon={Globe} size={32} className="mr-4" />
            <h2 className="text-5xl font-thin tracking-wide text-neutral-900">
              {blog.headingOne}
            </h2>
          </div>
          <p className="text-xl text-neutral-700 font-light leading-relaxed tracking-wide">
            {blog.headingOnedesc}
          </p>
        </div>

        {/* Featured Image with Elegant Frame */}
        {blog.singleblogimg && (
          <div className="mb-16 group">
            <div className="relative overflow-hidden rounded-3xl shadow-2xl">
              <img
                src={blog.singleblogimg}
                alt="Feature"
                className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 border-8 border-white/30 pointer-events-none"></div>
            </div>
          </div>
        )}

        {/* Sophisticated Social Share */}
        <div className="text-center py-16 border-t border-neutral-200/50">
          <h3 className="text-3xl font-thin tracking-wide text-neutral-800 mb-10">
            Share this Narrative
          </h3>
          <div className="flex justify-center space-x-12">
            {[
              { Icon: Facebook, color: "text-blue-700" },
              { Icon: Twitter, color: "text-sky-500" },
              { Icon: Instagram, color: "text-pink-600" },
              { Icon: Linkedin, color: "text-blue-800" }
            ].map(({ Icon, color }, index) => (
              <a
                key={index}
                href="#"
                className={`group relative ${color} transition-all duration-500`}
              >
                <LuxuryIcon 
                  icon={Icon} 
                  size={48} 
                  className="opacity-70 hover:opacity-100"
                  hoverEffect={true}
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(SingleBlog);