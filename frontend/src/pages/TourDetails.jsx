import React, { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Calendar as CalIcon,
  DollarSign,
  MapPin,
  Users,
  Star,
} from "lucide-react";
import ReactDatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { format } from "date-fns";
import tourData from "../assets/data/tour.js";

const TourDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const tour = useMemo(
    () => tourData.find((t) => String(t.id) === String(id)),
    [id]
  );
  const [selectedDate, setSelectedDate] = useState(null);

  if (!tour)
    return <div className="text-center py-12 text-xl">Tour not found</div>;

  const {
    photo,
    title,
    desc,
    price,
    reviews,
    city,
    distance,
    maxGroupSize,
    avgRating,
  } = tour;

  const renderStars = (rating) =>
    Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={16}
        className={
          i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
        }
      />
    ));

  const isLoggedIn = () =>
    localStorage.getItem("isLoggedIn") === "true" ||
    !!localStorage.getItem("user");

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-orange-50 to-orange-100 py-10 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* HERO IMAGE */}
        <div className="relative h-96 md:h-[500px] overflow-hidden rounded-3xl shadow-lg">
          <img
            src={photo}
            alt={title}
            className="w-full h-full object-cover hover:scale-105 transition"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>

          <div className="absolute bottom-8 left-8 text-white">
            <h1 className="text-3xl md:text-5xl font-bold">{title}</h1>

            <div className="flex items-center space-x-4 mt-2">
              <span className="flex items-center gap-1">
                <MapPin size={18} /> {city}
              </span>

              <span className="flex items-center gap-1">
                <Users size={18} /> Max {maxGroupSize}
              </span>
            </div>
          </div>
        </div>

        {/* CONTENT GRID */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* LEFT SIDE */}
          <div className="space-y-6">
            <p className="text-lg text-gray-800 leading-relaxed">{desc}</p>

            {/* PRICE + DISTANCE */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-white p-5 rounded-xl shadow border border-orange-100">
                <div className="flex items-center gap-2 mb-2 text-gray-700">
                  <DollarSign size={20} className="text-orange-500" />
                  <span className="font-semibold">Price</span>
                </div>
                <p className="text-2xl font-bold text-orange-600">₹{price}</p>
              </div>

              <div className="bg-white p-5 rounded-xl shadow border border-orange-100">
                <div className="flex items-center gap-2 mb-2 text-gray-700">
                  <MapPin size={20} className="text-orange-500" />
                  <span className="font-semibold">Distance</span>
                </div>
                <p className="text-xl">{distance} km away</p>
              </div>
            </div>

            {/* CALENDAR DATE PICKER */}
            <div>
              <label className="block font-semibold text-gray-700 mb-2">
                <CalIcon className="inline mr-2 text-orange-500" size={18} />
                Select a Date
              </label>

              <ReactDatePicker
                selected={selectedDate}
                onChange={(date) => setSelectedDate(date)}
                dateFormat="EEEE, d MMMM yyyy"
                placeholderText="Choose a date"
                className="w-full p-3 rounded-xl border bg-white shadow focus:ring-2 focus:ring-orange-300"
                calendarClassName="rounded-xl shadow-lg border border-gray-200"
                popperPlacement="bottom-start"
              />
            </div>

            {/* BOOK BUTTON */}
            <button
              onClick={() => {
                if (!isLoggedIn()) return navigate("/login");

                navigate("/login", {
                  state: {
                    tour,
                    date: selectedDate ? selectedDate.toISOString() : null,
                  },
                });
              }}
              className="w-full bg-gradient-to-r from-orange-400 to-orange-600 text-white py-3 rounded-xl font-semibold shadow hover:scale-[1.02] transition cursor-pointer"
            >
              Book This Tour
            </button>
          </div>

          {/* REVIEWS */}
          <div className="bg-white rounded-xl p-6 shadow border border-orange-100 space-y-6">
            <h3 className="text-2xl font-semibold text-gray-800 mb-2">
              Customer Reviews
            </h3>

            <div className="flex items-center gap-2">
              {renderStars(Math.round(avgRating))}
              <span className="text-gray-600">{avgRating} stars</span>
            </div>

            <p className="text-gray-600">{reviews.length} reviews</p>

            <div className="space-y-4">
              {reviews.map((review, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-orange-50 rounded-lg border border-orange-200"
                >
                  <div className="font-semibold">{review.name}</div>
                  <div className="flex mt-1">{renderStars(review.rating)}</div>
                  <p className="text-gray-700 mt-1">{review.comment}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TourDetails;
