import { Card } from "@/components/ui/card";
import axios from "axios";
import React, { useEffect, useState } from "react";

const MyApps = () => {
  const [apps, setApps] = useState([]);

  useEffect(() => {
    const getMyApps = async () => {
      try {
        const { data } = await axios.get(
          "https://portfolio-server-6e7i.onrender.com/api/v1/softwareapplication/getall",
          { withCredentials: true }
        );

        setApps(data.softwareApplications || []);
      } catch (error) {
        console.error(
          "Apps fetching error:",
          error.response?.data || error.message
        );
      }
    };

    getMyApps();
  }, []);

  return (
    <div className="w-full flex flex-col gap-8 sm:gap-12 text-foreground transition-colors duration-300">

      {/* My Apps Heading */}
      <div className="w-full max-w-6xl mx-auto flex items-center justify-center gap-3 sm:gap-6">

        {/* Left Line */}
        <span className="flex-1 h-0.5 bg-border"></span>

        {/* Heading */}
        <h1 className="flex items-center gap-3 sm:gap-4 text-[2rem] sm:text-[2.75rem] md:text-[3rem] lg:text-[3.8rem] tracking-[8px] sm:tracking-[15px] font-extrabold whitespace-nowrap">
          MY APPS
          
        </h1>

        {/* Right Line */}
        <span className="flex-1 h-0.5 bg-border"></span>
      </div>

      {/* Apps Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">

        {apps.map((element) => (
          <Card
            key={element._id}
            className="min-h-36 sm:min-h-44 p-5 flex flex-col justify-center items-center gap-4 text-center bg-card text-card-foreground border border-border shadow-sm hover:border-primary/50 hover:-translate-y-1 hover:shadow-md transition-all duration-300"
          >
            {/* SVG Center */}
            <div className="w-full h-16 sm:h-24 flex items-center justify-center">
              <img
                src={element.svg?.url}
                alt={element.name}
                className="max-h-14 sm:max-h-20 max-w-full w-auto object-contain"
              />
            </div>

            {/* App Name Center */}
            <p className="text-foreground text-sm sm:text-base font-semibold text-center">
              {element.name}
            </p>
          </Card>
        ))}

      </div>
    </div>
  );
};

export default MyApps;