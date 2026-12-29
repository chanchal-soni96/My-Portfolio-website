import axios from "axios";
import React, { useEffect, useState } from "react";

const About = () => {
  const [user, setUser] = useState([]);
  useEffect(() => {
    const getMyProfile = async () => {
      const { data } = await axios.get(
        "https://portfolio-server-6e7i.onrender.com/api/v1/user/me/portfolio",
        { withCredentials: true },
      );
      setUser(data.user);
    };
    getMyProfile();
  }, []);
  return (
    <div className="w-full flex flex-col overflow-visible">
      <div className="flex items-center justify-center w-full gap-3 sm:gap-5">
        {/* Left Line */}
        <span className="flex-1 h-0.5 bg-slate-300"></span>

        {/* Heading */}
        <h1 className="flex items-center gap-3 sm:gap-4 text-[2rem] sm:text-[2.75rem] md:text-[3rem] lg:text-[3.8rem] tracking-[8px] sm:tracking-[15px] font-extrabold whitespace-nowrap">
          ABOUT
          <span className="font-extrabold">ME</span>
        </h1>

        {/* Right Line */}
        <span className="flex-1 h-0.5 bg-slate-300"></span>
      </div>

      <div className="text-center">
        <p className="uppercase text-xl text-slate-400">
          Allow me to introduce myself.
        </p>
      </div>
      <div>
        <div className="grid md:grid-cols-2 my-8 sm:my-20 gap-14 overflow-visible">
          <div className="flex justify-center items-center overflow-visible min-w-0 py-8">
            <img
              src={user.avatar?.url}
              alt={user.fullName || "Profile"}
              className="h-60 sm:h-85 md:h-87.5 lg:h-112.5 max-w-[85%] rounded-2xl border-2 border-border bg-background p-2 object-cover shadow-xl transition-all duration-500 hover:scale-[1.02]"
            />
          </div>
          <div className="flex justify-center flex-col tracking-[1px] text-xl gap-5">
            <p>{user.aboutMe}</p>
          </div>
        </div>
        <p className="tracking-[1px] text-xl">
          My dedication and perseverance in timely delivery of work are integral
          to me. I maintain the courage to face any challenges for extended
          periods.
        </p>
      </div>
    </div>
  );
};

export default About;