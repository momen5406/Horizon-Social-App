import React from "react";
import Style from "./Navbar.module.css";
import Logo from "./../Logo/Logo";
import { Grid2X2, Home, Search, Settings, Users } from "lucide-react";


const Navbar = () => {
  return (
    <nav className="bg-background-main px-10 py-4 flex items-center justify-between">
      <Logo className="text-3xl!" />
      <ul className="text-white md:flex hidden items-center gap-8  ">
        <li data-tip="Home" className="tooltip tooltip-bottom text-primary-orange flex flex-col items-center gap-2 cursor-pointer">
            <Home />
        </li>
        <li data-tip="Explore"  className="tooltip tooltip-bottom flex flex-col items-center gap-2 cursor-pointer">
          <Grid2X2 />
        </li>
        <li data-tip="Groups"  className="tooltip tooltip-bottom flex flex-col items-center gap-2 cursor-pointer">
          <Users />
        </li>
        <li data-tip="Settings"  className="tooltip tooltip-bottom flex flex-col items-center gap-2 cursor-pointer">
          <Settings />
        </li>
      </ul>
      <div className="w-[128px] text-right">
        <div className="dropdown dropdown-end">
          <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
            <div className="w-10 rounded-full">
              <img
                alt="Tailwind CSS Navbar component"
                src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
            </div>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
            <li>
              <a className="justify-between">
                Profile
              </a>
            </li>
            <li><a>Settings</a></li>
            <li><a>Logout</a></li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
