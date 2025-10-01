import React from "react";
import CountUp from "react-countup";
import { FaUserMd, FaStethoscope, FaHospital } from "react-icons/fa";

const ServicesCard = () => {
  const services = [
    {
      icon: <FaUserMd className="text-4xl text-white" />,
      count: 199,
      label: "Total Doctors",
    },
    {
      icon: <FaStethoscope className="text-4xl text-white" />,
      count: 598,
      label: "Total Reviews",
    },
    {
      icon: <FaHospital className="text-4xl text-white" />,
      count: 2998,
      label: "Patients",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto py-12 px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
      {services.map((service, index) => (
        <div
          key={index}
          className="flex flex-col items-center justify-center bg-gradient-to-r from-blue-500 to-indigo-600 p-8 rounded-2xl shadow-xl transform hover:scale-105 transition-transform duration-300"
        >
          <div className="mb-4">{service.icon}</div>
          <h2 className="text-4xl font-bold text-white mb-2">
            <CountUp start={0} end={service.count} duration={3} />
          </h2>
          <p className="text-white text-lg font-medium">{service.label}</p>
        </div>
      ))}
    </div>
  );
};

export default ServicesCard;
