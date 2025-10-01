import React from "react";
import { Link, useLoaderData, useParams } from "react-router-dom";
import { BiCheckCircle, BiXCircle } from "react-icons/bi";
import { toast } from "react-toastify";

const DoctorProfile = () => {
  const { id } = useParams();
  const data = useLoaderData();

  const singleDoctor = data.find(
    (doctor) => String(doctor.registrationNumber) === id
  );

  if (!singleDoctor) {
    return (
      <h2 className="text-center text-red-500 text-2xl font-semibold mt-10">
        No Doctor Found
      </h2>
    );
  }

  const {
    name,
    image,
    education,
    experience,
    registrationNumber,
    availability,
    consultationFee,
  } = singleDoctor;
  const today = new Date().toLocaleDateString("en-US", { weekday: "long" });
  const isAvailableToday = availability.includes(today);

  return (
    <div className="max-w-3xl mx-auto my-12 p-6 bg-white/60 backdrop-blur-md border border-gray-200 rounded-2xl shadow-lg">
      {/* Profile Header */}
      <div className="flex flex-col items-center">
        <img
          src={image}
          alt={name}
          className="w-36 h-36 object-cover rounded-full border-4 border-blue-500 shadow-md"
        />
        <h1 className="mt-4 text-3xl font-bold text-gray-800">{name}</h1>
        <h3 className="text-lg text-gray-500">{education}</h3>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        <div className="p-5 bg-gradient-to-tr from-blue-50 to-blue-100 rounded-xl shadow-sm hover:shadow-md transition">
          <h4 className="text-sm text-gray-500">Experience</h4>
          <p className="text-lg font-semibold text-gray-700">
            {experience} years
          </p>
        </div>

        <div className="p-5 bg-gradient-to-tr from-green-50 to-green-100 rounded-xl shadow-sm hover:shadow-md transition">
          <h4 className="text-sm text-gray-500">Registration No.</h4>
          <p className="text-lg font-semibold text-gray-700">
            {registrationNumber}
          </p>
        </div>

        <div className="p-5 bg-gradient-to-tr from-purple-50 to-purple-100 rounded-xl shadow-sm hover:shadow-md transition">
          <h4 className="text-sm text-gray-500">Consultation Fee</h4>
          <p className="text-lg font-semibold text-gray-700">
            ৳{consultationFee}
          </p>
        </div>

        <div className="p-5 bg-gradient-to-tr from-pink-50 to-pink-100 rounded-xl shadow-sm hover:shadow-md transition">
          <h4 className="text-sm text-gray-500">Availability</h4>
          <p className="text-lg font-semibold text-gray-700">
            {availability.join(", ")}
          </p>
        </div>
        <div className="flex justify-between items-center p-4 rounded-xl shadow-sm border bg-white hover:shadow-md transition w-full">
          <span className="font-medium text-gray-700">Availability</span>

          <div className="mx-auto">
            <Link to="/my-bookings" state={{ doctor: singleDoctor }}>
              {isAvailableToday ? (
                (() => {
                  const existingBookings =
                    JSON.parse(localStorage.getItem("bookings")) || [];
                  const isAlreadyBooked = existingBookings.some(
                    (doc) =>
                      doc.registrationNumber === singleDoctor.registrationNumber
                  );

                  return isAlreadyBooked ? (
                    <button
                      disabled
                      className="bg-gray-400 text-white px-4 py-2 rounded cursor-not-allowed"
                    >
                      Already Booked
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        const updatedBookings = [
                          ...existingBookings,
                          singleDoctor,
                        ];
                        localStorage.setItem(
                          "bookings",
                          JSON.stringify(updatedBookings)
                        );
                        toast.success(`${name} booked successfully`);
                      }}
                      className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                    >
                      Book Now
                    </button>
                  );
                })()
              ) : (
                <button
                  disabled
                  className="bg-gray-400 text-white px-4 py-2 rounded cursor-not-allowed"
                >
                  Not Available Today
                </button>
              )}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;
