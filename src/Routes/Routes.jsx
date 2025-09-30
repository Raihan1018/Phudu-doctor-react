import { createBrowserRouter } from "react-router-dom";
import Root from "../pages/Root/Root";
import ErrorPage from "../pages/ErrorPage/ErrorPage";
import Home from "../pages/Home/Home";
import MyBookings from "../pages/MyBookings/MyBookings";
import Blogs from "../pages/Blogs/Blogs";
import Contact from "../pages/Contact/Contact";
import DoctorProfile from "../pages/DoctorProfile/DoctorProfile";

export const router = createBrowserRouter([
  {
    path: "/",
    errorElement: ErrorPage,
    Component: Root,
    children: [
      {
        index: true,
        path: "/",
        loader: () => fetch("./doctors.json"),
        Component: Home,
      },
      {
        path: "my-bookings",
        Component: MyBookings,
      },
      {
        path: "blogs",
        Component: Blogs,
      },
      {
        path: "contact",
        Component: Contact,
      },
      {
        path: "/doctor-profile/:id",
        loader: () => fetch("./doctors.json"),
        Component: DoctorProfile,
      },
    ],
  },
]);
