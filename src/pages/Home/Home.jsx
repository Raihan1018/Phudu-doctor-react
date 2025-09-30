import { Suspense } from "react";
import Banner from "../../components/Banner/Banner";
import PageTitle from "../../components/PageTitle/PageTitle";
import Doctors from "../Doctors/Doctors";
import { useLoaderData } from "react-router-dom";
import Services from "../../components/Services/Services";

const Home = () => {
  const data = useLoaderData();
  // console.log(data);
  // const promiseData = fetch('doctors.json').then(res => res.json())
  return (
    <div>
      <PageTitle title="Home" />
      <Banner />
      <Doctors data={data} />
      <Services />
    </div>
  );
};

export default Home;
