import { Suspense } from "react";
import Doctor from "../Doctor/Doctor";

const Doctors = ({ data }) => {
  return (
    <div>
      <div className="w-10/12 mx-auto text-center my-5">
        <h1 className="text-2xl font-semibold text-center">Our Best Doctors</h1>
        <p className="text-center text-gray-300 px-10">
          Our platform connects you with verified, experienced doctors across
          various specialties — all at your convenience. Whether it's a <br />
          routine checkup or urgent consultation, book appointments in minutes
          and receive quality care you can trust.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.map((doctor) => (
          <Doctor key={doctor.registrationNumber} doctor={doctor} />
        ))}
      </div>
    </div>
  );
};

export default Doctors;
