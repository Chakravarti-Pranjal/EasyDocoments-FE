import React from "react";
import page from "../../public/assets/404.png";
import { NavLink } from "react-router-dom";

const ErrorPage = () => {
  return (
    <div className="w-full h-screen flex flex-col items-center place-content-center">
      <div>
        <img src={page} alt="404 page" />
        <div className="text-center">
          <h1 className="text-6xl  text-[#434343]">Page not found</h1>
          <p className="my-4 text-xl">
            Do you have any thoughts you’d like to share?
          </p>
          <div className="mt-8">
            <NavLink
              to="/"
              className=" bg-[#30aab1] hover:bg-[#29919b] border-2 border-[#117fae1e] text-white font-semibold py-3 px-[4.5rem]  rounded-full shadow-md transition duration-300"
            >
              Go Home
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;
