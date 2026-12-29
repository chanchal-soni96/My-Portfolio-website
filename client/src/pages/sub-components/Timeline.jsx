
import axios from "axios";
import React, { useEffect, useRef, useState } from "react";

const Timeline = () => {
  const [timeline, setTimeline] = useState([]);
  const [isVisible, setIsVisible] = useState(false);
  const timelineRef = useRef(null);

  // Fetch Timeline
  useEffect(() => {
    const getMyTimeline = async () => {
      try {
        const { data } = await axios.get(
          "https://portfolio-server-6e7i.onrender.com/api/v1/timeline/getall",
          { withCredentials: true }
        );

        setTimeline(data.timelines || []);
      } catch (error) {
        console.error(
          "Timeline fetching error:",
          error.response?.data || error.message
        );
      }
    };

    getMyTimeline();
  }, []);

  // Observe Timeline Visibility
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold: 0.25,
      }
    );

    const section = timelineRef.current;

    if (section) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  // Current Role
  const isCurrentRole = (element) => {
    const endDate = element.timeline?.to;

    return (
      !endDate ||
      String(endDate).toLowerCase() === "present"
    );
  };

  // Create Continuous SVG Path
  const createTimelinePath = (count) => {
    if (count < 2) return "";

    const points = Array.from({ length: count }, (_, index) => ({
      x: ((index + 0.5) / count) * 1000,
      y: index % 2 === 0 ? 45 : 135,
    }));

    let path = `M ${points[0].x} ${points[0].y}`;

    for (let i = 0; i < points.length - 1; i++) {
      const current = points[i];
      const next = points[i + 1];

      const mid = (current.x + next.x) / 2;

      path += `
        C ${mid} ${current.y},
          ${mid} ${next.y},
          ${next.x} ${next.y}
      `;
    }

    return path;
  };

  const timelinePath = createTimelinePath(timeline.length);

  return (
    <section
      ref={timelineRef}
      className="w-full py-16 overflow-hidden bg-background text-foreground transition-colors duration-300"
    >
      <style>{`
        @keyframes drawTimeline {
          from {
            stroke-dashoffset: 1;
          }

          to {
            stroke-dashoffset: 0;
          }
        }

        .timeline-progress {
          stroke-dasharray: 1;
          stroke-dashoffset: 1;
        }

        .timeline-progress.is-active {
          animation: drawTimeline 3s linear forwards;
        }

        @media (prefers-reduced-motion: reduce) {
          .timeline-progress.is-active {
            animation: none;
            stroke-dashoffset: 0;
          }
        }
      `}</style>

      {/* Heading */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 mb-16">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground">
          My Journey<span className="text-muted-foreground">.</span>
        </h1>

        <p className="mt-4 text-sm sm:text-base text-muted-foreground">
          My professional experience and educational background.
        </p>
      </div>

      {/* Desktop Timeline */}
      {timeline.length > 0 && (
        <div className="hidden lg:block max-w-375 mx-auto px-8 xl:px-12">
          <div className="relative">

            {/* Continuous SVG Timeline */}
            {timeline.length > 1 && (
              <svg
                className="absolute top-0 left-0 w-full h-42.5 overflow-visible pointer-events-none"
                viewBox="0 0 1000 170"
                preserveAspectRatio="none"
                fill="none"
              >
                {/* Background Dotted Line */}
                <path
                  d={timelinePath}
                  stroke="currentColor"
                  strokeOpacity="0.35"
                  strokeWidth="1.5"
                  strokeDasharray="2 8"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />

                {/* Animated Solid Line */}
                <path
                  key={timeline.map((item) => item._id).join("-")}
                  d={timelinePath}
                  pathLength="1"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  className={`timeline-progress ${
                    isVisible ? "is-active" : ""
                  }`}
                />
              </svg>
            )}

            {/* Timeline Items */}
            <div
              className="grid gap-0"
              style={{
                gridTemplateColumns: `repeat(${timeline.length}, minmax(0, 1fr))`,
              }}
            >
              {timeline.map((element, index) => {
                const isTop = index % 2 === 0;
                const current = isCurrentRole(element);

                return (
                  <div
                    key={element._id}
                    className="relative min-w-0 min-h-130"
                  >
                    {/* Circle Node */}
                    <div
                      className={`absolute left-1/2 -translate-x-1/2 z-10
                        w-12 h-12 rounded-full border-2 border-black dark:border-white
                        bg-background flex items-center justify-center
                        ${isTop ? "top-5.25" : "top-27.75"}
                      `}
                    >
                      <span className="w-3 h-3 rounded-full bg-foreground" />
                    </div>

                    {/* Timeline Content */}
                    <div
                      className="absolute left-0 right-0 px-2"
                      style={{
                        top: isTop ? "100px" : "190px",
                      }}
                    >
                      {/* Current Role */}
                      {current && (
                        <span className="inline-block bg-foreground text-background text-xs font-medium px-3 py-2 rounded-md mb-4">
                          Current Role
                        </span>
                      )}

                      {/* Date */}
                      <p className="text-sm text-muted-foreground mb-6">
                        {element.timeline?.from || ""}
                        {" – "}
                        {element.timeline?.to || "Present"}
                      </p>

                      {/* Title */}
                      <h2 className="text-xl xl:text-2xl font-bold leading-tight mb-5 text-foreground wrap-break-word">
                        {element.title}
                      </h2>

                      {/* Description */}
                      <p className="text-sm text-muted-foreground leading-7 whitespace-pre-line wrap-break-word">
                        {element.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Mobile and Tablet Timeline */}
      <div className="lg:hidden max-w-2xl mx-auto px-6">
        <div className="relative border-l border-dotted border-border ml-3 pl-8 space-y-12">

          {timeline.map((element) => {
            const current = isCurrentRole(element);

            return (
              <div key={element._id} className="relative">

                {/* Circle */}
                <div className="absolute -left-10.5 top-1 w-5 h-5 rounded-full border-2 border-black dark:border-white bg-background flex items-center justify-center">
                  <span className="w-2 h-2 bg-foreground rounded-full" />
                </div>

                {/* Current Role */}
                {current && (
                  <span className="inline-block bg-foreground text-background text-xs px-3 py-2 rounded-md mb-4">
                    Current Role
                  </span>
                )}

                {/* Date */}
                <p className="text-sm text-muted-foreground mb-3">
                  {element.timeline?.from || ""}
                  {" – "}
                  {element.timeline?.to || "Present"}
                </p>

                {/* Title */}
                <h2 className="text-xl sm:text-2xl font-bold mb-4 text-foreground">
                  {element.title}
                </h2>

                {/* Description */}
                <p className="text-sm sm:text-base text-muted-foreground leading-7 whitespace-pre-line">
                  {element.description}
                </p>

              </div>
            );
          })}

        </div>
      </div>

      {/* Empty State */}
      {timeline.length === 0 && (
        <p className="text-center text-muted-foreground py-10">
          No timeline information available.
        </p>
      )}

    </section>
  );
};

export default Timeline;