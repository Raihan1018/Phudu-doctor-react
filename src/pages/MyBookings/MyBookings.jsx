import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const savedBookings = JSON.parse(localStorage.getItem("bookings")) || [];
    setBookings(savedBookings);
  }, []);

  const handleCancel = (registrationNumber) => {
    const updatedBookings = bookings.filter(
      (doctor) => doctor.registrationNumber !== registrationNumber
    );
    setBookings(updatedBookings);
    localStorage.setItem("bookings", JSON.stringify(updatedBookings));
  };

  if (bookings.length === 0) {
    return (
      <h2 className="text-center text-red-500 text-2xl font-semibold mt-10">
        No bookings found
      </h2>
    );
  }

  const colors = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "red", "pink"];

  // Chart Data
  const data = bookings.map((doctor) => ({
    name: doctor.name,
    fee: doctor.consultationFee,
    education: doctor.education,
    registrationNumber: doctor.registrationNumber,
  }));

  return (
    <div className="max-w-5xl mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-6">My Bookings</h1>

      {/* Chart Section */}
      <div className="flex justify-center">
        <BarChart
          width={600}
          height={350}
          data={data}
          margin={{
            top: 20,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="fee" fill="#8884d8" label={{ position: "top" }}>
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={colors[index % colors.length]}
              />
            ))}
          </Bar>
        </BarChart>
      </div>

      {/* Appointments List */}
      <div className="mt-10 space-y-6">
        <h1 className="text-xl font-semibold">My Today Appointments</h1>
        <p className="text-gray-600">
          Our platform connects you with verified, experienced doctors across
          various specialties — all at your convenience.
        </p>

        {bookings.map((doctor) => (
          <div
            key={doctor.registrationNumber}
            className="border bg-slate-900 p-5 rounded-lg"
          >
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold text-white">
                  Name: {doctor.name}
                </h2>
                <h3 className="text-slate-300">{doctor.education}</h3>
              </div>
              <h4 className="text-slate-300">
                Appointment Fee: {doctor.consultationFee} + VAT
              </h4>
            </div>
            <div className="divider my-3 border-t border-slate-700"></div>
            <div className="text-center">
              <button
                onClick={() => {
                  toast(`${name} canaled successfully`);
                  handleCancel(doctor.registrationNumber);
                }}
                className="text-red-500 px-4 py-1.5 rounded-full border w-full hover:bg-red-800 hover:text-white"
              >
                Cancel Appointment
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyBookings;
