import React from "react";
import { MapPin, Star } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { motion as Motion } from "framer-motion";

const TourCard = ({ tour }) => {
  const { id, title, photo, price, featured, city, avgRating } = tour;
  const navigate = useNavigate();

  return (
    <Motion.div
      className="relative rounded-2xl overflow-hidden shadow-lg group cursor-pointer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* IMAGE */}
      <img
        src={photo}
        alt={title}
        className="w-full h-72 object-cover transition-transform duration-700 group-hover:scale-110"
      />

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/60 transition duration-500" />

      {/* FEATURED */}
      {featured && (
        <span className="absolute top-4 left-4 bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-semibold z-10">
          Featured
        </span>
      )}

      {/* TOP INFO */}
      <div className="absolute top-4 right-4 flex items-center gap-1 bg-white/90 px-3 py-1 rounded-full text-sm font-semibold z-10">
        <Star size={16} className="text-yellow-500 fill-yellow-400" />
        {avgRating}
      </div>

      {/* CONTENT */}
      <div className="absolute bottom-0 left-0 right-0 p-5 text-white z-10">
        <div className="flex items-center gap-2 text-sm mb-1">
          <MapPin size={16} className="text-orange-400" />
          {city}
        </div>

        <h3 className="text-xl font-semibold leading-tight mb-3">{title}</h3>

        <div className="flex items-center justify-between">
          <span className="text-lg font-bold">
            ₹{price}
            <span className="text-sm font-normal"> /person</span>
          </span>

          <Motion.button
            onClick={() => navigate(`/tours/${id}`)}
            whileTap={{ scale: 0.95 }}
            className="px-5 py-2 bg-orange-500 text-white rounded-full text-sm font-semibold hover:bg-orange-600 transition cursor-pointer"
          >
            View
          </Motion.button>
        </div>
      </div>
    </Motion.div>
  );
};

export default TourCard;
