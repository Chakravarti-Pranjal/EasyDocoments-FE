import React from "react";
import { NavLink } from "react-router-dom";

const BreadCrumNavigation = ({ tool, top }) => {
  return (
    <div
      className={`bg-[#059C9C] text-white text-sm flex items-center gap-1 px-4 py-3 rounded-full absolute 2xl:left-80 left-1 top-${top}`}
    >
      <NavLink to="/" className="hover:underline">
        Home{" "}
      </NavLink>
      / {tool}
    </div>
  );
};

export default BreadCrumNavigation;
