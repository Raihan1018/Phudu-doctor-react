import React from "react";
import bannerImg from "../../assets/banner-img-1.png";

const Banner = () => {
  return (
    <div className="p-5">
      <div className="p-5 space-y-3 mx-auto">
        <h2 className="text-2xl font-semibold text-center">
          Dependable Care, Backed by Trusted <br /> Professionals.
        </h2>
        <p className="text-center text-gray-300 px-10">
          Our platform connects you with verified, experienced doctors across
          various specialties — all at your convenience. Whether it's a <br />{" "}
          routine checkup or urgent consultation, book appointments in minutes
          and receive quality care you can trust.
        </p>
        <div className="text-center space-x-5 my-3">
          <input
            type="text"
            placeholder="Search any doctor..."
            className="input input-bordered input-primary w-full max-w-xs"
          />
          <button className="btn btn-primary">Search Now</button>
        </div>
      </div>
      <div className="flex gap-5 w-10/12 mx-auto">
        <img  src={bannerImg} alt="" className="w-1/2 object-cover hover:scale-105 transition-all ease-in-out duration-200" />
        <img src={bannerImg} alt="" className="w-1/2 object-cover hover:scale-105 transition-all ease-in-out duration-200" />
      </div>
    </div>
  );
};

export default Banner;
