import React from "react";
import { Compass, MapPin, UsersRound, Star } from "lucide-react";
import { motion as Motion } from "framer-motion";

const steps = [
  {
    icon: Compass,
    title: "Explore Destinations",
    description: "Find places that match your travel dreams.",
    points: [
      "Top-rated places curated for you",
      "Hidden gems & trending spots",
      "Personalized location suggestions",
    ],
    price: "Packages start ₹10,000",
  },
  {
    icon: MapPin,
    title: "Choose Your Route",
    description: "Select the perfect path for your next adventure.",
    points: [
      "Smart route recommendations",
      "Weather-based route planning",
      "Distance & time-optimized options",
    ],
    price: "Packages start ₹10,000",
  },
  {
    icon: UsersRound,
    title: "Plan with Experts",
    description: "Get guidance from top-rated travel experts.",
    points: [
      "Talk to certified travel planners",
      "Customized itineraries",
      "24/7 support for your journey",
    ],
    price: "Packages start ₹10,000",
  },
];

const HorizontalBars = () => {
  return (
    <Motion.div
      className="flex flex-col items-center justify-center my-32 px-4"
      initial={{ opacity: 0.2, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeInOut" }}
      viewport={{ once: true }}
    >
      <h1 className="text-3xl sm:text-4xl font-semibold mb-2 text-center">
        Find Your Perfect <span className="text-orange-500">Destination</span>
      </h1>

      <p className="text-center text-lg text-gray-600 mb-8">
        Discover Destinations Based on Your Interests
      </p>

      <Motion.div
        className="space-y-12 w-full max-w-5xl text-base"
        initial="hidden"
        animate="show"
        variants={{
          hidden: { opacity: 0, y: 50 },
          show: {
            opacity: 1,
            y: 0,
            transition: { staggerChildren: 0.12, duration: 0.6 },
          },
        }}
      >
        {steps.map((item, index) => (
          <Motion.div
            key={index}
            className="
              grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch
              bg-white shadow-md cursor-pointer rounded-xl
              hover:shadow-xl hover:border-orange-400 transition-all duration-300
            "
            initial={{ opacity: 0, scale: 0.98 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.995 }}
            animate={{ opacity: 1 }}
            transition={{ delay: index * 0.06, duration: 0.45 }}
            style={{ backdropFilter: "blur(8px)" }}
          >
            {/* LEFT: main content */}
            <div
              className={`md:col-span-2 flex gap-6 p-6 sm:p-8 ${
                index === 1 ? "order-2 md:order-2" : "order-1"
              }`}
            >
              <div className="flex-shrink-0">
                <item.icon className="text-orange-500 w-12 h-12 sm:w-14 sm:h-14" />
              </div>

              <div className="flex-1">
                <h2 className="text-2xl font-semibold text-gray-800">
                  {item.title}
                </h2>

                <p className="mt-1 text-gray-600 text-lg">{item.description}</p>

                <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-gray-500 text-sm">
                  {item.points.map((p, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-1 w-2 h-2 rounded-full bg-orange-500 flex-shrink-0" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* RIGHT: price column */}
            <div
              className={`flex flex-col justify-center p-6 md:border-l ${
                index === 1
                  ? "order-1 md:order-1 md:border-l-0 md:border-r"
                  : "order-2"
              }`}
            >
              <div>
                <div className="text-lg font-medium text-gray-600">
                  Starting Price
                </div>

                <div className="text-3xl font-bold text-orange-500 mt-1">
                  {item.price}
                </div>
              </div>

              <div className="mt-4 text-sm text-gray-400">
                Free cancellation • Instant confirmation
              </div>
            </div>
          </Motion.div>
        ))}
      </Motion.div>
    </Motion.div>
  );
};

export default HorizontalBars;
