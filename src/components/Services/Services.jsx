import React from "react";
import CountUp from "react-countup";

const Services = () => {
  return (
    <div>
      <div className="w-10/12 mx-auto text-center my-5">
        <h1 className="text-2xl font-semibold text-center">
          We Provide Best Medical Services
        </h1>
        <p className="text-center text-gray-300 px-10">
          Our platform connects you with verified, experienced doctors across
          various specialties — all at your convenience.
        </p>
      </div>
      {/* services card */}
      <div>
        <CountUp duration={25} start={0} end={199} />
      </div>
    </div>
  );
};

export default Services;
