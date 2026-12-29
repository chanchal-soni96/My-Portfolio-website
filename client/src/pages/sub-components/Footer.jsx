import React, { useEffect, useState } from "react";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import axios from "axios";

const Footer = () => {
  const [user, setUser] = useState({});

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const getMyProfile = async () => {
      try {
        const { data } = await axios.get(
          "https://portfolio-server-6e7i.onrender.com/api/v1/user/me/portfolio",
          { withCredentials: true }
        );

        setUser(data.user);
      } catch (error) {
        console.error("Failed to fetch profile:", error);
      }
    };

    getMyProfile();
  }, []);

  return (
    <footer className="w-full mt-16 bg-black text-white overflow-hidden">

      {/* Footer Information */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pt-12 pb-8">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Brand */}
          <div>
            <h2 className="text-3xl font-bold tracking-tight">
              {user.fullName || "Your Name"}
            </h2>

            <p className="mt-4 text-sm text-neutral-400 leading-7 max-w-xs">
              Python Developer & Full-Stack Developer.
              Building modern applications and meaningful digital experiences.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-neutral-400 text-sm mb-5">
              Explore
            </p>

            <div className="grid grid-cols-2 gap-y-4 text-sm">
              {[
                ["About", "about"],
                ["Skills", "skills"],
                ["Projects", "projects"],
                ["Experience", "timeline"],
                ["Contact", "contact"],
              ].map(([label, id]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className="w-fit hover:text-neutral-400 transition-colors"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="text-neutral-400 text-sm mb-5">
              Get in touch
            </p>

            {user.email && (
              <a
                href={`mailto:${user.email}`}
                className="inline-flex items-center gap-2 text-sm hover:text-neutral-400 transition-colors"
              >
                {user.email}
                <ArrowUpRight size={16} />
              </a>
            )}

            <div className="flex items-center gap-5 mt-7">

              {user.gitHubURL && (
                <a
                  href={user.gitHubURL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="hover:text-neutral-400 transition-colors"
                >
                  <FaGithub size={21} />
                </a>
              )}

              {user.linkedInURL && (
                <a
                  href={user.linkedInURL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="hover:text-neutral-400 transition-colors"
                >
                  <FaLinkedin size={21} />
                </a>
              )}

            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-10 text-xs text-neutral-500">
          © {new Date().getFullYear()} {user.fullName || "Your Name"}. All rights reserved.
        </div>

        {/* Closing Heading */}
        <div className="flex justify-between items-center gap-4 mt-12">

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
            See you around.
          </h2>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-sm hover:text-neutral-400 transition-colors"
          >
            Back to top
            <ArrowUp size={19} />
          </button>

        </div>
      </div>

      {/* Full Width Video Section */}
      <div className="relative w-full h-75 sm:h-100 md:h-120 lg:h-130 overflow-hidden bg-white">

        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src="/yash-animation.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

      </div>

      {/* Bottom Caption */}
      <div className="bg-black text-neutral-400 px-6 sm:px-10 lg:px-16 py-6">

        <div className="max-w-7xl mx-auto flex justify-between items-center gap-4">

          <p className="text-xs">
            Made with passion.
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;