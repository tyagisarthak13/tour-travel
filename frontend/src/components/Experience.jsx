import React from "react";
import { TrendingUp, UserCheck, Award } from "lucide-react";
import { motion as Motion } from "framer-motion";
import CountUp from "react-countup";

const Experience = () => {
  return (
    <Motion.div
      className="py-16"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeInOut" }}
      viewport={{ once: true }}
    >
      <Motion.h1
        className="text-3xl sm:text-4xl font-semibold mb-6 text-center text-gray-800"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        Experience our{" "}
        <span className="text-orange-500">IMTC Tour & Travel</span>
      </Motion.h1>

      <Motion.p
        className="text-lg text-gray-600 mb-12 text-center max-w-2xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
      >
        With our all experience, <br />
        we will provide you the best services.
      </Motion.p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12 max-w-6xl mx-auto">
        {/* Successful Trips */}
        <Motion.div
          className="flex flex-col items-center bg-white/20 p-6 rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <TrendingUp className="text-orange-500 mb-4 text-4xl" />
          <span className="text-2xl font-semibold text-gray-800">
            <CountUp
              end={12000}
              duration={4}
              separator=","
              enableScrollSpy
              scrollSpyOnce
            />
            +
          </span>
          <h6 className="text-lg text-gray-600">Successful Trips</h6>
        </Motion.div>

        {/* Regular Clients */}
        <Motion.div
          className="flex flex-col items-center bg-white/20 p-6 rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <UserCheck className="text-green-500 mb-4 text-4xl" />
          <span className="text-2xl font-semibold text-gray-800">
            <CountUp
              end={2000}
              duration={3}
              separator=","
              enableScrollSpy
              scrollSpyOnce
            />
            +
          </span>
          <h6 className="text-lg text-gray-600">Regular Clients</h6>
        </Motion.div>

        {/* Experience */}
        <Motion.div
          className="flex flex-col items-center bg-white/20 p-6 rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Award className="text-yellow-500 mb-4 text-4xl" />
          <span className="text-2xl font-semibold text-gray-800">
            <CountUp end={10} duration={3} enableScrollSpy scrollSpyOnce />
            k+
          </span>
          <h6 className="text-lg text-gray-600">Experience</h6>
        </Motion.div>
      </div>
    </Motion.div>
  );
};

export default Experience;
