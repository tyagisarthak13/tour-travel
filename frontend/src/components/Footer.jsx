import React from "react";
import { Link } from "react-router-dom";
import imtcTour from "../assets/imtcTour.png";

// Lucide Icons
import { Facebook, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="flex items-center justify-between gap-4 py-3 mt-auto px-3">
      {/* Logo */}
      <Link
        to="/"
        className="flex-shrink-0 transition-transform hover:scale-105 duration-200"
      >
        <div className="flex items-center">
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center mr-2">
            <img src={imtcTour} alt="Logo" />
          </div>

          <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
            IMTC Tour & Travel
          </span>
        </div>
      </Link>

      {/* Middle text */}
      <p className="flex-1 border-l border-gray-400 pl-4 text-sm text-gray-500 max-sm:hidden">
        &copy; 2025. All Rights Reserved.
      </p>

      {/* Social Icons */}
      <div className="flex gap-4">
        <a
          href="https://www.facebook.com/share/1JPyqQzsJ1/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Facebook className="w-6 h-6 text-orange-500 hover:text-orange-600 cursor-pointer transition-colors" />
        </a>

        <a
          href="https://www.instagram.com/imtc_payment/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Instagram className="w-6 h-6 text-orange-500 hover:text-orange-600 cursor-pointer transition-colors" />
        </a>

        <a
          href="https://www.linkedin.com/in/imtc-gurmeet-52b8b6392/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Linkedin className="w-6 h-6 text-orange-500 hover:text-orange-600 cursor-pointer transition-colors" />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
