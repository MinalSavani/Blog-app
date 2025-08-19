import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { HiDotsHorizontal } from "react-icons/hi"; // 3 dots icon

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-black text-gray-400 px-6 py-6 font-semibold text-xl ">
      <div className="flex justify-between items-center">
        
        {/* LEFT SECTION - Desktop menu or Mobile toggle */}
        <div className="flex items-center space-x-6">
          {/* Hamburger / ... menu for mobile */}
          <div className="md:hidden cursor-pointer" onClick={() => setMenuOpen(!menuOpen)}>
            <HiDotsHorizontal size={28} />
          </div>

          {/* Nav items - shown only on desktop */}
          <div className="hidden md:flex space-x-6">
            <NavLink
              to="/author"
              className={({ isActive }) => (isActive ? "text-teal-200" : "text-gray-400")}
            >
              Authors
            </NavLink>

            <NavLink
              to="/most-liked"
              className={({ isActive }) => (isActive ? "text-teal-200" : "text-gray-400")}
            >
              MostLikedPost
            </NavLink>

            <NavLink
              to="/most-comment"
              className={({ isActive }) => (isActive ? "text-teal-200" : "text-gray-400")}
            >
              MostCommentPost
            </NavLink>
          </div>
        </div>

        {/* RIGHT SECTION - Logo */}
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? "text-teal-200" : "text-gray-400")}
        >
          Writely
        </NavLink>
      </div>

      {/* Dropdown menu for mobile */}
      {menuOpen && (
        <div className="flex flex-col mt-4 space-y-3 md:hidden">
          <NavLink
            to="/author"
            className={({ isActive }) => (isActive ? "text-teal-200" : "text-gray-400")}
            onClick={() => setMenuOpen(false)}
          >
            Authors
          </NavLink>
          <NavLink
            to="/most-liked"
            className={({ isActive }) => (isActive ? "text-teal-200" : "text-gray-400")}
            onClick={() => setMenuOpen(false)}
          >
            MostLikedPost
          </NavLink>
          <NavLink
            to="/most-comment"
            className={({ isActive }) => (isActive ? "text-teal-200" : "text-gray-400")}
            onClick={() => setMenuOpen(false)}
          >
            MostCommentPost
          </NavLink>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
