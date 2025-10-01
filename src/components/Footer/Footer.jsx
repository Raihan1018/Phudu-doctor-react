import React from "react";
import { FaTwitter, FaYoutube, FaFacebookF } from "react-icons/fa";
import { NavLink } from "react-router-dom";

const Footer = () => {
  const links = (
    <>
      <li>
        <NavLink
          className={({ isActive }) =>
            isActive ? "text-green-400 underline underline-offset-2 " : ""
          }
          to="/"
        >
          Home
        </NavLink>
      </li>
      <li>
        <NavLink
          className={({ isActive }) =>
            isActive ? "text-green-400 underline underline-offset-2 " : ""
          }
          to="/my-bookings"
        >
          My-Bookings
        </NavLink>
      </li>
      <li>
        <NavLink
          className={({ isActive }) =>
            isActive ? "text-green-400 underline underline-offset-2 " : ""
          }
          to="/blogs"
        >
          Blogs
        </NavLink>
      </li>
      <li>
        <NavLink
          className={({ isActive }) =>
            isActive ? "text-green-400 underline underline-offset-2 " : ""
          }
          to="/contact"
        >
          Contact Us
        </NavLink>
      </li>
    </>
  );
  return (
    <footer className="bg-gradient-to-r from-indigo-600 to-blue-500 text-white py-10">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center md:items-start gap-8">
        {/* Logo & Copyright */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <div className="flex items-center gap-3">
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="text-white"
            >
              <path d="M22.672 15.226l-2.432.811.841 2.515c.33 1.019-.209 2.127-1.23 2.456-1.15.325-2.148-.321-2.463-1.226l-.84-2.518-5.013 1.677.84 2.517c.391 1.203-.434 2.542-1.831 2.542-.88 0-1.601-.564-1.86-1.314l-.842-2.516-2.431.809c-1.135.328-2.145-.317-2.463-1.229-.329-1.018.211-2.127 1.231-2.456l2.432-.809-1.621-4.823-2.432.808c-1.355.384-2.558-.59-2.558-1.839 0-.817.509-1.582 1.327-1.846l2.433-.809-.842-2.515c-.33-1.02.211-2.129 1.232-2.458 1.02-.329 2.13.209 2.461 1.229l.842 2.515 5.011-1.677-.839-2.517c-.403-1.238.484-2.553 1.843-2.553.819 0 1.585.509 1.85 1.326l.841 2.517 2.431-.81c1.02-.33 2.131.211 2.461 1.229.332 1.018-.21 2.126-1.23 2.456l-2.433.809 1.622 4.823 2.433-.809c1.242-.401 2.557.484 2.557 1.838 0 .819-.51 1.583-1.328 1.847m-8.992-6.428l-5.01 1.675 1.619 4.828 5.011-1.674-1.62-4.829z"></path>
            </svg>
            <span className="font-bold text-xl">MediCare</span>
          </div>
          <p className="text-sm mt-2">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-col md:flex-row gap-8 text-center md:text-left">
          <div className="flex flex-col gap-2">
            <h3 className="font-semibold text-lg">Services</h3>
           {links}
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="font-semibold text-lg">Support</h3>
            <a href="#" className="hover:underline">
              FAQ
            </a>
            <a href="#" className="hover:underline">
              Contact
            </a>
            <a href="#" className="hover:underline">
              Terms of Service
            </a>
          </div>
        </div>

        {/* Social Icons */}
        <div className="flex gap-4">
          <a
            href="#"
            className="p-3 bg-white/20 rounded-full hover:bg-white/40 transition"
          >
            <FaTwitter className="text-white text-xl" />
          </a>
          <a
            href="#"
            className="p-3 bg-white/20 rounded-full hover:bg-white/40 transition"
          >
            <FaYoutube className="text-white text-xl" />
          </a>
          <a
            href="#"
            className="p-3 bg-white/20 rounded-full hover:bg-white/40 transition"
          >
            <FaFacebookF className="text-white text-xl" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
