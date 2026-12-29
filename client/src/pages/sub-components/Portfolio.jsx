import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Portfolio = () => {
  const [viewAll, setViewAll] = useState(false);
  const [projects, setProjects] = useState([]);
  useEffect(() => {
    const getMyProjects = async () => {
      const { data } = await axios.get(
        "https://portfolio-server-6e7i.onrender.com/api/v1/project/getall",
        { withCredentials: true }
      );
      setProjects(data.projects);
    };
    getMyProjects();
  }, []);
  return (
    <div>
      <div className="w-full max-w-6xl mx-auto mb-12 flex items-center justify-center gap-3 sm:gap-6">

  {/* Left Line */}
  <span className="flex-1 h-0.5 bg-slate-300"></span>

  {/* Desktop Heading */}
  <h1 className="hidden sm:flex items-center gap-4 text-[2.75rem] md:text-[3rem] lg:text-[3.8rem] tracking-[15px] font-extrabold whitespace-nowrap">
    FETURED
    <span className="inline-flex! w-auto! font-extrabold">
      PROJECTS
    </span>
  </h1>

  {/* Mobile Heading */}
  <h1 className="flex sm:hidden items-center gap-3 text-2xl tracking-[6px] font-extrabold whitespace-nowrap">
    FETURED
    <span className=" inline-flex! w-auto! font-extrabold">
      PROJECTS
    </span>
  </h1>

  {/* Right Line */}
  <span className="flex-1 h-0.5 bg-slate-300"></span>

</div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {viewAll
          ? projects &&
            projects.map((element) => {
              return (
                <Link to={`/project/${element._id}`} key={element._id}>
                  <img
                    src={element.projectBanner && element.projectBanner.url}
                    alt={element.title}
                  />
                </Link>
              );
            })
          : projects &&
            projects.slice(0, 9).map((element) => {
              return (
                <Link to={`/project/${element._id}`} key={element._id}>
                  <img
                    src={element.projectBanner && element.projectBanner.url}
                    alt={element.title}
                  />
                </Link>
              );
            })}
      </div>
      {projects && projects.length > 9 && (
        <div className="w-full text-center my-9">
          <Button className="w-52" onClick={() => setViewAll(!viewAll)}>
            {viewAll ? "Show Less" : "Show More"}
          </Button>
        </div>
      )}
    </div>
  );
};

export default Portfolio;