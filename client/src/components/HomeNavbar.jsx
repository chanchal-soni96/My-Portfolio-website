import React, { useEffect, useState } from "react";
import axios from "axios";
import { Moon, Sun, X, ArrowUpRight } from "lucide-react";
import { useTheme } from "@/components/theme-provider";

const HomeNavbar = () => {
  const [name, setName] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
    const [user, setUser] = useState({});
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

  const links = [
    { name: "Home", href: "#hero" },
    { name: "Timeline", href: "#timeline" },
    { name: "About Me", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "My Projects", href: "#portfolio" },
    { name: "My Apps", href: "#apps" },
    { name: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const { data } = await axios.get(
          `https://portfolio-server-6e7i.onrender.com/api/v1/user/me/portfolio`
        );

        if (data.success && data.user?.fullName) {
          setName(data.user.fullName.trim().split(" ")[0]);
        }
      } catch (error) {
        console.error("Error fetching portfolio user:", error);
      }
    };

    fetchUser();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      {/* Navbar */}
      <header className="fixed left-0 top-7 z-60 w-full px-4">
        <nav className="portfolio-navbar relative mx-auto flex h-18 w-full max-w-96.5 items-center justify-between rounded-[25px] px-5 shadow-lg">
          <a
            href="#home"
            onClick={closeMenu}
            className="portfolio-brand text-[25px] font-bold tracking-tight"
          >
            {name}
          </a>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="theme-toggle flex h-10 w-10 items-center justify-center rounded-lg"
            >
              <span className="theme-icon">
                {resolvedTheme === "dark" ? (
                  <Sun size={21} strokeWidth={1.8} />
                ) : (
                  <Moon size={21} strokeWidth={1.8} />
                )}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className="menu-button flex h-11 w-13.5 items-center justify-center rounded-xl bg-[#f5f5f5] text-black"
            >
              <span className="menu-dots">
                <span />
                <span />
                <span />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* Full Screen Menu */}
      <div
        className={`menu-overlay ${menuOpen ? "menu-overlay-open" : ""}`}
        aria-hidden={!menuOpen}
      >
        {/* Blurred background */}
        <button
          type="button"
          className="menu-backdrop"
          onClick={closeMenu}
          aria-label="Close navigation menu"
          tabIndex={menuOpen ? 0 : -1}
        />

        {/* Menu Panel */}
        <aside
          className={`menu-panel ${menuOpen ? "menu-panel-open" : ""}`}
          aria-label="Main navigation"
          aria-hidden={!menuOpen}
          inert={!menuOpen}
        >
          {/* Close Button */}
          <div className="menu-panel-header">
            <span className="menu-close-label">close</span>

            <button
              type="button"
              onClick={closeMenu}
              className="menu-close-button"
              aria-label="Close menu"
            >
              <X size={27} strokeWidth={1.7} />
            </button>
          </div>

          {/* Main Links */}
          <div className="menu-panel-content">
            <div className="menu-main-links">
              {links.slice(0, 3).map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={closeMenu}
                  className="menu-main-link"
                >
                  {link.name}
                  <ArrowUpRight className="menu-link-arrow" size={25} />
                </a>
              ))}
            </div>

            {/* Secondary Links */}
            <div className="menu-secondary-links">
              {links.slice(3).map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={closeMenu}
                  className="menu-secondary-link"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Bottom Section */}
          <div className="menu-panel-footer">
            <p>{user.email}</p>
            <a href="#contact" onClick={closeMenu}>
              Get in touch <ArrowUpRight size={17} />
            </a>
          </div>
        </aside>
      </div>
    </>
  );
};

export default HomeNavbar;