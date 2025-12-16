import React from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { motion as Motion } from "framer-motion";
import professionalService from "../assets/professionalService.avif";
import uniqueDestinations from "../assets/uniqueDestinations.webp";
import affordablePrices from "../assets/affordablePrices.webp";
import aboutBanner from "../assets/aboutBanner.avif";
import franceTrip from "../assets/franceTrip.png";
import indiaTrip from "../assets/indiaTrip.png";
import indonesiaTrip from "../assets/indonesiaTrip.png";

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6 } },
};

const About = () => {
  return (
    <div className="about-page">
      <section
        className="about-header text-center py-16 bg-cover bg-center relative"
        style={{
          backgroundImage: `url(${aboutBanner})`,
        }}
      >
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <Motion.h1
          className="text-white text-4xl font-bold relative z-10"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Welcome to <span className="text-orange-400">IMTC</span>
        </Motion.h1>
        <Motion.p
          className="text-white mt-4 text-lg relative z-10"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Your Trusted Travel Agency for Seamless Booking Experiences
        </Motion.p>
      </section>

      <section className="about-intro py-16 px-4 bg-light-gray">
        <Motion.div
          className="container mx-auto text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <Motion.h2
            className="text-3xl font-bold mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            About <span className="text-orange-500">IMTC</span>
          </Motion.h2>
          <Motion.p
            className="text-lg"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            IMTC Tour & Travel is a leading travel agency offering personalized
            booking experiences to help travelers plan their perfect vacation.
            With a wide range of tours, activities, and accommodations, we make
            your travel dreams come true.
          </Motion.p>
        </Motion.div>
      </section>

      <section className="our-mission py-16">
        <Motion.div
          className="container mx-auto text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <Motion.h2
            className="text-3xl font-bold mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Our <span className="text-orange-500">Mission</span>
          </Motion.h2>
          <Motion.p
            className="text-lg"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Our mission is to provide seamless, reliable, and hassle-free travel
            booking services that empower our customers to explore the world
            with ease. We strive to offer <br />
            exceptional customer service and the best travel deals.
          </Motion.p>
        </Motion.div>
      </section>

      <section className="why-choose-us py-16 bg-light-gray">
        <Motion.div
          className="container mx-auto text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <Motion.h2
            className="text-3xl font-bold mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Why Choose <span className="text-orange-500">Us?</span>
          </Motion.h2>
          <div className="flex flex-wrap justify-center gap-6">
            {[
              {
                img: professionalService,
                title: "Professional Service",
                desc: "We offer expert assistance and personalized guidance to ensure your trip is perfectly planned.",
              },
              {
                img: uniqueDestinations,
                title: "Unique Destinations",
                desc: "We curate exclusive travel packages to unique destinations across the world, ensuring a one-of-a-kind experience.",
              },
              {
                img: affordablePrices,
                title: "Affordable Prices",
                desc: "We ensure our customers get the best value for their money, offering competitive rates for every trip.",
              },
            ].map((item, index) => (
              <Motion.div
                key={index}
                className="w-full md:w-1/3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.3, duration: 0.8 }}
              >
                <img
                  className="rounded-lg mb-4"
                  src={item.img}
                  alt={item.title}
                />
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p>{item.desc}</p>
              </Motion.div>
            ))}
          </div>
        </Motion.div>
      </section>

      {/* HOW WE WORK */}
      <section className="py-20 bg-white">
        <div className="container mx-auto max-w-5xl text-center">
          <h2 className="text-3xl font-bold mb-12">
            How We <span className="text-orange-500">Work</span>
          </h2>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              "Understand Your Needs",
              "Plan & Customize",
              "Book & Confirm",
              "Travel Stress-Free",
            ].map((step, i) => (
              <Motion.div
                key={i}
                className="p-6 border rounded-xl"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="text-orange-500 text-3xl font-bold mb-2">
                  0{i + 1}
                </div>
                <p>{step}</p>
              </Motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="our-team py-16 bg-white/20">
        <Motion.div
          className="container mx-auto text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <Motion.h2
            className="text-3xl font-bold mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Meet Our <span className="text-orange-500">Customers</span>
          </Motion.h2>
          <p className="text-lg mb-8">
            Our customers inspire us every day with their incredible travel
            stories. We take pride in helping them explore new destinations{" "}
            <br />
            with comfort, confidence, and unforgettable experiences.
          </p>
          <div className="flex flex-wrap justify-center gap-8 max-w-5xl mx-auto">
            {[
              {
                img: franceTrip,
                name: "Ujjwal Panchal",
                location: "France Trip",
                review:
                  "IMTC planned our France trip perfectly. Flights and hotels were well managed, making the journey smooth and enjoyable.",
              },
              {
                img: indiaTrip,
                name: "Alex Morgan",
                location: "India Tour",
                review:
                  "Amazing service and great support throughout the journey. The team was always available and made our trip comfortable and enjoyable.",
              },
              {
                img: indonesiaTrip,
                name: "Neha Sharma",
                location: "Indonesia Vacation",
                review:
                  "Best travel experience ever! IMTC handled everything professionally and offered great deals. Highly recommended for international trips.",
              },
            ].map((item, index) => (
              <Motion.div
                key={index}
                className="bg-white shadow-lg rounded-2xl p-6 w-full sm:w-[320px] text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
              >
                {/* Avatar */}
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-20 h-20 mx-auto rounded-full object-cover mb-4"
                />

                {/* Review */}
                <p className="text-gray-600 italic mb-4">“{item.review}”</p>

                {/* Name */}
                <h3 className="text-lg font-semibold text-gray-800">
                  {item.name}
                </h3>

                <p className="text-sm text-orange-500 font-medium">
                  {item.location}
                </p>
              </Motion.div>
            ))}
          </div>
        </Motion.div>
      </section>

      <section className="contact-info py-16 bg-light-gray text-center">
        <Motion.div
          className="container mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <Motion.h2
            className="text-3xl font-bold mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Get in <span className="text-orange-500">Touch</span>
          </Motion.h2>
          <p className="text-lg mb-4">
            Have any questions or need help with your booking? We're here to
            assist you.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Mail className="w-8 h-8 mb-4 text-orange-600" />,
                title: "Email",
                content: "support@imtc.co.in",
              },
              {
                icon: <Phone className="w-8 h-8 mb-4 text-orange-600" />,
                title: "Phone",
                content: "+91-1234556789",
              },
              {
                icon: <MapPin className="w-8 h-8 mb-4 text-orange-600" />,
                title: "Address",
                content: "Sec-63, Noida, India",
              },
            ].map((item, index) => (
              <Motion.div
                key={index}
                className="text-center"
                initial="hidden"
                animate="visible"
                variants={fadeIn}
                transition={{ delay: index * 0.2 }}
              >
                <div className="flex justify-center">{item.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p>{item.content}</p>
              </Motion.div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <a
              href="mailto:support@imtc.co.in"
              className="inline-block px-8 py-3 bg-white text-orange-500 rounded-full font-semibold hover:bg-orange-50 transition duration-300"
            >
              Contact Us
            </a>
          </div>
        </Motion.div>
      </section>
    </div>
  );
};

export default About;
