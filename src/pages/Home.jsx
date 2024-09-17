import React from "react";
import Hero from "../components/Hero";
import Tools from "../components/Tools";
import Steps from "../components/Steps";
import PlayStore from "../components/PlayStore";
import Faq from "../components/Faq.jsx";

const Home = () => {
  return (
    <div className="overflow-hidden">
      <Hero />
      <Tools />
      <Steps />
      <PlayStore />
      <Faq />
    </div>
  );
};

export default Home;
