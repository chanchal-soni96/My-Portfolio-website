import React from "react";
import Hero from "./sub-components/Hero";
import Timeline from "./sub-components/Timeline";
import About from "./sub-components/About";
import Portfolio from "./sub-components/Portfolio";
import MyApps from "./sub-components/MyApps";
import Contact from "./sub-components/Contact";
import Skills from "./sub-components/Skills";
import HomeNavbar from "@/components/HomeNavbar";

const Home = () => {
  return (
    <>
      <HomeNavbar />
      <article className="px-5 mt-10 sm:mt-14 md:16 lg:mt-24 xl:mt-32 sm:mx-auto w-full max-w-262.5 flex flex-col gap-14 ">

        <div id="hero">
          <Hero />
        </div>
        <div id="timeline">
          <Timeline />
        </div>

        <div id="about">
          <About />
        </div>

        <div id="skills">
          <Skills />
        </div>

        <div id="portfolio">
          <Portfolio />
        </div>

        <div id="apps">
          <MyApps />
        </div>

        <div id="contact">
          <Contact />
        </div>
      </article>
    </>
  );
};

export default Home;