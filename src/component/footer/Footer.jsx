import React from "react";
import { Link } from "react-router-dom";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaFacebook, FaLinkedin, FaInstagram, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="bg-[#01375b] text-white lg:mt-60 mt-20">
      {/* Contact Short Section */}
      <section className="w-[85%] mx-auto py-10 px-8 bg-[#52a5be] rounded-3xl shadow-lg transform -translate-y-20">
        <h3 className="text-2xl font-semibold text-center text-white mb-6">
          Properties Links
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 overflow-y-auto max-h-64 px-4 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
          <ul className="text-white space-y-2">
            <li className="hover:underline cursor-pointer">Property for Sale in Gurugram</li>
            <li className="hover:underline cursor-pointer">Flats in Gurugram</li>
            <li className="hover:underline cursor-pointer">Apartments in Gurugram</li>
            <li className="hover:underline cursor-pointer">House for Sale in Gurugram</li>
            <li className="hover:underline cursor-pointer">Ready To Move Flats in Gurugram</li>
            <li className="hover:underline cursor-pointer">Flats in Dwarka Expressway Gurugram</li>
            <li className="hover:underline cursor-pointer">Villas in Dwarka Expressway Gurugram</li>
            <li className="hover:underline cursor-pointer">Property for Sale in Gurugram</li>
            <li className="hover:underline cursor-pointer">Flats in Gurugram</li>
            <li className="hover:underline cursor-pointer">Apartments in Gurugram</li>
            <li className="hover:underline cursor-pointer">House for Sale in Gurugram</li>
            <li className="hover:underline cursor-pointer">Ready To Move Flats in Gurugram</li>
            <li className="hover:underline cursor-pointer">Flats in Dwarka Expressway Gurugram</li>
            <li className="hover:underline cursor-pointer">Villas in Dwarka Expressway Gurugram</li>
          </ul>

          <ul className="text-white space-y-2">
            <li className="hover:underline cursor-pointer">Property for Sale in Gurugram</li>
            <li className="hover:underline cursor-pointer">Flats in Gurugram</li>
            <li className="hover:underline cursor-pointer">Apartments in Gurugram</li>
            <li className="hover:underline cursor-pointer">House for Sale in Gurugram</li>
            <li className="hover:underline cursor-pointer">Ready To Move Flats in Gurugram</li>
            <li className="hover:underline cursor-pointer">Flats in Dwarka Expressway Gurugram</li>
            <li className="hover:underline cursor-pointer">Villas in Dwarka Expressway Gurugram</li>
            <li className="hover:underline cursor-pointer">Property for Sale in Gurugram</li>
            <li className="hover:underline cursor-pointer">Flats in Gurugram</li>
            <li className="hover:underline cursor-pointer">Apartments in Gurugram</li>
            <li className="hover:underline cursor-pointer">House for Sale in Gurugram</li>
            <li className="hover:underline cursor-pointer">Ready To Move Flats in Gurugram</li>
            <li className="hover:underline cursor-pointer">Flats in Dwarka Expressway Gurugram</li>
            <li className="hover:underline cursor-pointer">Villas in Dwarka Expressway Gurugram</li>
          </ul>

          <ul className="text-white space-y-2">
            <li className="hover:underline cursor-pointer">Property for Sale in Gurugram</li>
            <li className="hover:underline cursor-pointer">Flats in Gurugram</li>
            <li className="hover:underline cursor-pointer">Apartments in Gurugram</li>
            <li className="hover:underline cursor-pointer">House for Sale in Gurugram</li>
            <li className="hover:underline cursor-pointer">Ready To Move Flats in Gurugram</li>
            <li className="hover:underline cursor-pointer">Flats in Dwarka Expressway Gurugram</li>
            <li className="hover:underline cursor-pointer">Villas in Dwarka Expressway Gurugram</li>
            <li className="hover:underline cursor-pointer">Property for Sale in Gurugram</li>
            <li className="hover:underline cursor-pointer">Flats in Gurugram</li>
            <li className="hover:underline cursor-pointer">Apartments in Gurugram</li>
            <li className="hover:underline cursor-pointer">House for Sale in Gurugram</li>
            <li className="hover:underline cursor-pointer">Ready To Move Flats in Gurugram</li>
            <li className="hover:underline cursor-pointer">Flats in Dwarka Expressway Gurugram</li>
            <li className="hover:underline cursor-pointer">Villas in Dwarka Expressway Gurugram</li>
          </ul>



        </div>
      </section>

      {/* Footer Section */}
      <footer className=" pb-4 ">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-8">
          {/* Subscribe Section */}
          <div>
            <h3 className=" text-xl font-semibold mb-2">
              "GROW YOUR FUTURE TODAY."
            </h3>
            <hr className="border-gray-500 mb-4" />
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <FaMapMarkerAlt className="text-xl mt-1" />
                <p className="text-sm">
                  Office no. 412, Vipul Business Park, Sector 48, Gurugram,
                  Haryana, 122001
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <FaPhoneAlt className="text-xl" />
                <p className="text-sm">1800-120-12301</p>
              </div>
              <div className="flex items-center space-x-3">
                <FaEnvelope className="text-xl" />
                <p className="text-sm">propcodes@gmail.com</p>
              </div>
            </div>
          </div>
          {/* About Us */}
          <div className="flex flex-col w-44 lg:mx-auto">
            <h3 className="text-lg font-bold leading-3 mb-4 tracking-wider">LINKS</h3>

            <Link to={"/testimonial"} className="hover:underline">About Us</Link>
            <Link to={"/testimonial"} className="hover:underline">Buy</Link>
            <Link to={"/testimonial"} className="hover:underline">Rent</Link>
            <Link to={"/testimonial"} className="hover:underline">PG</Link>
            <Link to={"/blog"} className="hover:underline">blogs</Link>
            <Link to={"/term&condition"} className="hover:underline">Contact Us</Link>
          </div>

          {/* Contact Section */}
          <div className="space-y-6">
            <h3 className="text-lg semi-bold mb-4">
              EXPERIENCE PROPCODES ON MOBILE
            </h3>
            <p className="text-gray-400 flex gap-4 items-center ">
              <span className="">
                <img src="https://static.squareyards.com/ui-assets/images/google-play.png" />
              </span>
              <span>
                <img src="https://static.squareyards.com/ui-assets/images/app-store.png" />
              </span>
            </p>
            <p className="font-bold text-xl">Follow Us</p>
            <div className="flex gap-4 text-3xl ">
              <FaInstagram />
              <FaYoutube />
              <FaLinkedin />
              <FaFacebook />
            </div>

          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-12 border-t border-white px-8 py-4">
          <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-4 text-center md:text-left">
            <p className="text-gray-400">
              © {new Date().getFullYear()} Propcodes. All Rights Reserved.
            </p>
            <div className="space-x-4">
              <Link
                to="/privacy-policy"
                className="text-gray-400 hover:text-white"
              >
                Disclaimer
              </Link>
              <Link
                to="/privacy-policy"
                className="text-gray-400 hover:text-white"
              >
                Privacy Policy
              </Link>
              <Link
                to="/term&condition"
                className="text-gray-400 hover:text-white"
              >
                Terms & Conditions
              </Link>

            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
