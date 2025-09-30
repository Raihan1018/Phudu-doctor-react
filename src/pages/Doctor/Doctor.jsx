import { Link } from "react-router-dom";

const Doctor = ({ doctor }) => {
  const { image, experience, name, education, registrationNumber } = doctor;

  

  return (
    <Link to={`/doctor-profile/${registrationNumber}`}>
      <div className="card border shadow-xl p-3">
        <figure>
          <img
            className="h-[250px] w-full object-cover rounded-md"
            src={image}
            alt={name}
          />
        </figure>
        <div className="card-body">
          <div className="flex space-x-4">
            <div className="badge badge-primary badge-outline text-green-400">
              Available
            </div>

            <div className="badge badge-secondary badge-outline">
              {experience}+ experience
            </div>
          </div>

          <h2 className="card-title">{name}</h2>
          <p>{education}</p>
          <div className="divider"></div>
          <h3>Reg No:{registrationNumber}</h3>
          <button className="btn btn-primary">View Details</button>
        </div>
      </div>
    </Link>
  );
};

export default Doctor;
