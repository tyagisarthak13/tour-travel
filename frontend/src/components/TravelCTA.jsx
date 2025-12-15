import React from "react";
import { motion as Motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import travelGirl from "../assets/travelGirl.avif";

const TravelCTA = () => {
  const navigate = useNavigate();
  return (
    <section className="w-full py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* LEFT CONTENT */}
        <Motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Ready to Explore? Let&apos;s <br />
            Chat About Your <br />
            <span className="text-orange-500">Dream Trip.</span>
          </h1>

          <p className="mt-6 text-lg text-gray-600 max-w-lg">
            We’ll turn your travel ideas into reality. Start your next adventure
            with IMTC Tour & Travel — your trusted travel companion. Let your
            wanderlust soar!
          </p>

          <div className="mt-8">
            <button
              onClick={() => navigate("/login")}
              className="inline-block px-8 py-4 bg-orange-500 text-white rounded-full text-lg font-semibold hover:bg-orange-600 transition cursor-pointer"
            >
              Plan Your Trip
            </button>
          </div>
        </Motion.div>

        {/* RIGHT IMAGE */}
        <Motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="flex justify-center md:justify-end"
        >
          <div className="bg-orange-100 rounded-3xl p-6 relative">
            <img
              src={travelGirl}
              alt="Travel Girl"
              className="w-[320px] md:w-[360px] rounded-2xl object-cover"
            />
          </div>
        </Motion.div>
      </div>
    </section>
  );
};

export default TravelCTA;
