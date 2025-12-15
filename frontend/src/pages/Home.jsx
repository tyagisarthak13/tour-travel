import React from "react";
import Header from "../components/Header";
import HorizontalBars from "../components/HorizontalBars";
import Services from "../components/Services";
import AllTours from "../components/AllTours";
import Experience from "../components/Experience";
import NewsLetterBox from "../components/NewsLetterBox";
import TravelCTA from "../components/TravelCTA";

import { ShieldCheck, HeartHandshake, Clock, Globe } from "lucide-react";
import { motion as Motion } from "framer-motion";

const Home = () => {
  return (
    <div>
      <Header />
      <Experience />
      <HorizontalBars />
      <Services />
      <AllTours />
      {/* CORE VALUES */}
      <section className="py-8 bg-light-gray">
        <div className="container mx-auto max-w-6xl text-center">
          <h2 className="text-3xl font-bold mb-12">
            Our <span className="text-orange-500">Core Values</span>
          </h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: ShieldCheck, title: "Trust" },
              { icon: HeartHandshake, title: "Transparency" },
              { icon: Clock, title: "Reliability" },
              { icon: Globe, title: "Global Expertise" },
            ].map((item, i) => (
              <Motion.div
                key={i}
                className="p-6 bg-white rounded-xl shadow-lg"
                whileHover={{ scale: 1.05 }}
              >
                <item.icon className="w-10 h-10 mx-auto text-orange-500 mb-4" />
                <h4 className="font-semibold">{item.title}</h4>
              </Motion.div>
            ))}
          </div>
        </div>
      </section>
      <TravelCTA />
      <NewsLetterBox />
    </div>
  );
};

export default Home;
