import { useState } from "react";
import { Facebook, Mail, Phone } from "lucide-react";
import { Link } from "react-router-dom";

function SignIn() {
  const [activeTab, setActiveTab] = useState("signin");

  return (
    <div className="min-h-screen flex items-center justify-center" >
      <div className="bg-white rounded-xl shadow-2xl overflow-hidden lg:max-w-6xl w-[90%]">
        <div className="flex flex-col lg:flex-row">
          {/* Left side with image */}
          <div className="lg:w-1/2 relative">
            <div
              className="h-64 lg:h-full bg-cover bg-center"
              style={{
                backgroundImage:
                  "url(https://images.pexels.com/photos/276514/pexels-photo-276514.jpeg?auto=compress&cs=tinysrgb&w=800)",
              }}
            >
              <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-between p-6 text-white">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold mb-2 text-center">
                    super speed
                  </h2>
                  <h1 className="text-3xl sm:text-4xl font-bold mb-4 text-center">
                    Welcome Back
                  </h1>
                  <p className="mb-8 text-sm sm:text-base">
                    To keep connected with us please login with your current
                    account
                  </p>
                </div>
                <div className="flex space-x-4 justify-center">
                  <button
                    onClick={() => setActiveTab("signin")}
                    className={`px-4 sm:px-6 py-2 rounded-full border-2 border-white text-sm sm:text-base ${activeTab === "signin"
                      ? "bg-white text-blue-500"
                      : "text-white"
                      }`}
                  >
                    sign in
                  </button>
                  <button
                    onClick={() => setActiveTab("signup")}
                    className={`px-4 sm:px-6 py-2 rounded-full border-2 border-white text-sm sm:text-base ${activeTab === "signup"
                      ? "bg-white text-blue-500"
                      : "text-white"
                      }`}
                  >
                    sign up
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right side with form */}
          <div className="lg:w-1/2 p-6 sm:p-8 bg-white">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#01375b] mb-6 text-center">
              {activeTab === "signin" ? "Sign in to Account" : "Create Account"}
            </h2>
            <div className="flex justify-center space-x-4 mb-6">
              <button className="p-2 rounded-full border border-gray-300">
                <Facebook className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
              </button>
              <button className="p-2 rounded-full border border-gray-300">
                <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-red-500" />
              </button>
              <button className="p-2 rounded-full border border-gray-300">
                <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-green-500" />
              </button>
            </div>
            <p className="text-center text-gray-600 mb-6 text-sm sm:text-base">
              or use your gmail account
            </p>
            <form className="space-y-4">
              {activeTab === "signup" && (
                <input
                  type="text"
                  placeholder="Name"
                  className="w-full px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
                />
              )}
              <input
                type="email"
                placeholder="Email"
                className="w-full px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
              />
              <input
                type="password"
                placeholder="Password"
                className="w-full px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
              />
              {activeTab === "signup" && (
                <input
                  type="password"
                  placeholder="Confirm Password"
                  className="w-full px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
                />
              )}
              <div className="flex flex-col sm:flex-row justify-between items-center space-y-2 sm:space-y-0">
                {activeTab === "signin" && (<label className="flex items-center">
                  <input type="checkbox" className="mr-2" />
                  <span className="text-xs sm:text-sm text-gray-600">
                    Remember me
                  </span>
                </label>)}
                {activeTab === "signin" && (<Link
                  to={""}
                  className="text-xs sm:text-sm text-blue-500 hover:underline"
                >
                  Forgot password
                </Link>)}
              </div>
              <button className="w-full bg-[#01375b] text-white py-2 rounded-full hover:bg-[#01375b]/90 transition duration-300 text-sm sm:text-base">
                {activeTab === "signin" ? "sign in" : "sign up"}
              </button>
            </form>
            <div className="mt-6 text-center text-xs sm:text-sm text-gray-600">
              <Link href="#" className="hover:underline">
                privacy policy
              </Link>{" "}
              ·{" "}
              <Link href="#" className="hover:underline">
                terms and conditions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignIn;
