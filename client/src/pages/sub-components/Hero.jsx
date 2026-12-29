import axios from "axios";
import React, { useEffect, useState } from "react";
import { Typewriter } from "react-simple-typewriter";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  const [user, setUser] = useState({});

  useEffect(() => {
    const getMyProfile = async () => {
      try {
        const { data } = await axios.get(
          "https://portfolio-server-6e7i.onrender.com/api/v1/user/me/portfolio",
          { withCredentials: true },
        );

        setUser(data.user);
      } catch (error) {
        console.error("Failed to fetch profile:", error);
      }
    };

    getMyProfile();
  }, []);

  return (
    <section className="w-full text-foreground transition-colors duration-300">
      <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] items-center gap-10 lg:gap-6">
        {/* LEFT SIDE - INTRODUCTION */}
        <div className="order-2 lg:order-1">
          {/* Availability */}
          <div className="mb-4 flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-50" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
            </span>

            <p className="text-sm font-medium text-muted-foreground">
              Available for opportunities
            </p>
          </div>

          {/* Introduction */}
          <h1 className="mb-4 text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl xl:text-6xl">
            Hi, I'm{" "}
            <span className="font-bold">{user.fullName || "Developer"}.</span>
          </h1>

          {/* Animated Designations */}
          <h2 className="min-h-10 text-lg font-bold tracking-wider sm:text-2xl md:text-3xl">
            <Typewriter
              words={[
                "PYTHON DEVELOPER",
                "MERN STACK DEVELOPER",
                "AI ENGINEER",
                "FASTAPI DEVELOPER",
              ]}
              loop={50}
              cursor
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={100}
            />
          </h2>

          {/* Social Links */}
          <div className="mt-7 flex w-fit items-center gap-5 rounded-2xl border border-border bg-card px-5 py-3 shadow-sm">
            <a
              href={user.gitHubURL || "https://github.com/YashVerma-stack"}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
            >
              <FaGithub className="h-7 w-7 text-foreground transition-transform hover:scale-110" />
            </a>

            <a
              href={
                user.linkedInURL || "https://www.linkedin.com/in/yash1verma/"
              }
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
            >
              <FaLinkedin className="h-7 w-7 text-sky-600 transition-transform hover:scale-110 dark:text-sky-400" />
            </a>
          </div>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-wrap gap-3 md:mt-8">
            <a
              href={user.gitHubURL || "https://github.com/YashVerma-stack"}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="flex items-center gap-2 rounded-full">
                <FaGithub size={18} />
                GitHub
              </Button>
            </a>

            {user.resume?.url && (
              <a
                href={user.resume.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="outline"
                  className="flex items-center gap-2 rounded-full"
                >
                  <ExternalLink size={18} />
                  Resume
                </Button>
              </a>
            )}
          </div>

          {/* About Me */}
          <p className="mt-8 max-w-3xl text-base leading-8 tracking-wide text-muted-foreground sm:text-lg">
            {user.aboutMe}
          </p>
        </div>

        {/* RIGHT SIDE - CHARACTER IMAGE */}
        <div className="order-1 lg:order-2 flex justify-center lg:justify-end pt-16 lg:pt-0">
          <div className="relative w-full max-w-75 sm:max-w-87.5 lg:max-w-105">
            {/* Background Glow */}
            <div className="absolute inset-10 rounded-full bg-primary/10 blur-3xl" />

            {/* Character Image */}
            <img
              src="hero-character-cropped.png"
              alt="Developer character illustration"
              className="relative z-10 w-full h-87.5 sm:h-107.5 lg:h-130 object-contain object-bottom transition-transform duration-500 hover:scale-105"
              loading="eager"
            />
          </div>
        </div>
      </div>

      <hr className="my-8 border-border md:my-10" />
    </section>
  );
};

export default Hero;