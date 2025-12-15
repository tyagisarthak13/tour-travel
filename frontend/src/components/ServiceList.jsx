import React from "react";
import ServiceCard from "./ServiceCard";
import { Hotel, Plane, Pyramid, Car, Map, ShieldCheck } from "lucide-react";

const services = [
  {
    icon: <Hotel className="text-orange-500" />,
    title: "Flight Booking",
    desc: "Book flights to your desired destination with ease. Our platform offers competitive prices and convenient booking options.",
  },
  {
    icon: <Plane className="text-orange-500" />,
    title: "Hotel Booking",
    desc: "Find and book the best hotels at your destination. From budget stays to luxury accommodations, we have something for every traveler.",
  },
  {
    icon: <Pyramid className="text-orange-500" />,
    title: "Adventure Tours",
    desc: "Embark on thrilling adventure tours to some of the most exciting and unexplored destinations. Perfect for adrenaline junkies and nature lovers.",
  },
  {
    icon: <Car className="text-orange-500" />,
    title: "Cab & Transport Services",
    desc: "Travel comfortably with our reliable cab and transport services. Choose from a wide range of vehicles for local sightseeing and long-distance journeys.",
  },
  {
    icon: <Map className="text-orange-500" />,
    title: "Custom Travel Packages",
    desc: "Get tailor-made travel packages designed according to your preferences. We plan everything from destinations to activities so you can travel stress-free.",
  },
  {
    icon: <ShieldCheck className="text-orange-500" />,
    title: "Travel Insurance",
    desc: "Stay protected throughout your journey with our comprehensive travel insurance plans, covering medical emergencies, trip cancellations, and more.",
  },
];

const ServiceList = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {services.map((item, index) => (
        <ServiceCard item={item} key={index} />
      ))}
    </div>
  );
};

export default ServiceList;
