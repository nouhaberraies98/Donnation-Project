import React from "react";
import { FaUserCircle } from "react-icons/fa"; // ✅ ajout de l'import

const ResponsiveMenu = ({ showMenu }) => {
  return (
    <div
      className={`fixed top-0 z-50 ${
        showMenu ? "left-0" : "-left-[100%]"
      } h-screen w-[75%] bg-white dark:bg-slate-950 dark:text-white
      transition-all duration-500 pt-24 pb-6 flex flex-col justify-between md:hidden`}
    >
      {/* navbar section*/}
      <div>
        {/* user section */}
        <div className="flex items-center justify-start gap-3 px-4">
          <FaUserCircle size={50} />
          <div>
            <h1 className="text-xl font-semibold">Nouha Berraies</h1>
            <h1 className="text-sm text-slate-500">+216 92397690</h1>
          </div>
        </div>

        {/* Menu section */}
        <nav className="mt-12 px-6">
          <ul className="space-y-6 text-lg font-semibold">
            <li>
              <a href="#">Home</a>
            </li>
            <li>
              <a href="#">Services</a>
            </li>
            <li>
              <a href="#">Contact</a>
            </li>
          </ul>
        </nav>
      </div>

      {/* nav footer section*/}
      <div className="px-6">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          ©2025 All Rights Reserved
        </p>
      </div>
    </div>
  );
};

export default ResponsiveMenu;
