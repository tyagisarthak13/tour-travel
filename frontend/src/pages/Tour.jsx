import React from "react";
import { motion as Motion } from "framer-motion";
import TourCard from "../components/TourCard";
import tourData from "../assets/data/tour.js";
import tourImg from "../assets/tour.jpg";

const slideUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const Tour = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* ================= HERO ================= */}
      <div className="w-full relative overflow-hidden">
        <Motion.div
          className="relative w-full py-16 bg-cover bg-center"
          initial="hidden"
          animate="visible"
          variants={slideUp}
        >
          <div
            className="absolute inset-0 bg-cover"
            style={{
              backgroundImage: `url(${tourImg})`,
              backgroundPosition: "center 40%",
            }}
          />
          <div className="absolute inset-0 bg-black/50" />

          <div className="relative z-10 text-center px-4">
            <Motion.h1
              className="text-white font-extrabold text-4xl sm:text-5xl md:text-6xl"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              Explore Our Tours
            </Motion.h1>

            <p className="mt-4 text-lg sm:text-xl text-gray-200 max-w-2xl mx-auto">
              Handpicked travel experiences crafted for unforgettable memories
            </p>
          </div>
        </Motion.div>
      </div>

      {/* ================= INTRO ================= */}
      <section className="py-16 px-4 text-center max-w-4xl mx-auto">
        <Motion.h2
          className="text-3xl font-bold mb-4"
          variants={slideUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          Choose Your <span className="text-orange-500">Next Adventure</span>
        </Motion.h2>

        <Motion.p
          className="text-gray-600 text-lg"
          variants={slideUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          Whether you’re looking for relaxing getaways, thrilling adventures, or
          cultural explorations — our tours are designed to give you the best
          travel experience with comfort and care.
        </Motion.p>
      </section>

      {/* ================= TOUR GRID ================= */}
      <div className="w-full px-4 sm:px-6 lg:px-10 py-10">
        <Motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8"
          initial="hidden"
          animate="visible"
          variants={slideUp}
        >
          {tourData.map((tour, index) => (
            <Motion.div
              key={index}
              variants={slideUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: index * 0.15 }}
            >
              <TourCard tour={tour} />
            </Motion.div>
          ))}
        </Motion.div>
      </div>

      {/* ================= CTA ================= */}
      <section className="py-20 bg-orange-500 text-white text-center px-4">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          Ready to Start Your Journey?
        </h2>
        <p className="max-w-xl mx-auto text-lg mb-8">
          Let us help you plan a trip that you’ll remember forever.
        </p>
        <a
          href="/login"
          className="inline-block px-8 py-4 bg-white text-orange-500 rounded-full font-semibold text-lg hover:bg-orange-50 transition"
        >
          Plan Your Trip
        </a>
      </section>
    </div>
  );
};

export default Tour;
