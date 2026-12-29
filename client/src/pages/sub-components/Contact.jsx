
import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { ArrowUpRight, Copy } from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
} from "react-icons/fa";

const Contact = () => {
  const [formData, setFormData] = useState({
    senderName: "",
    senderEmail: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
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


  const contactEmail = user.email;

  const socialLinks = [
    {
      name: "LinkedIn",
      url: user.linkedInURL,
      icon: FaLinkedin,
    },
    {
      name: "GitHub",
      url: user.gitHubURL,
      icon: FaGithub,
    },
    
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const { data } = await axios.post(
        "https://portfolio-server-6e7i.onrender.com/api/v1/message/send",
        formData,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      toast.success(data.message || "Message sent successfully!");

      setFormData({
        senderName: "",
        senderEmail: "",
        message: "",
      });
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to send message."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
      toast.success("Email copied successfully!");
    } catch {
      toast.error("Unable to copy email.");
    }
  };

  return (
    <section
      id="contact"
      className="w-full overflow-hidden bg-background px-6 py-24 text-foreground sm:px-10 lg:px-20 lg:py-32 transition-colors duration-300"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24">

        {/* LEFT SIDE */}
        <div className="flex flex-col justify-between gap-14">
          <div>
            <h2 className="text-6xl font-bold tracking-tight sm:text-7xl lg:text-8xl">
              Let's talk.
            </h2>

            <p className="mt-8 max-w-md text-lg leading-relaxed text-gray-400 sm:text-xl">
              Whether it's a full-time role or a freelance
              project, my inbox is open.
            </p>

            {/* Email */}
            <div className="mt-14 flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${contactEmail}`}
                className="break-all text-xl font-semibold transition-colors hover:text-gray-400 sm:text-2xl"
              >
                {contactEmail}
              </a>

              <a
                href={`mailto:${contactEmail}`}
                aria-label="Send email"
                className="transition-transform hover:-translate-y-1"
              >
                <ArrowUpRight size={25} />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email"
                className="rounded-xl border border-white/20 p-3 transition-all hover:bg-white hover:text-black"
              >
                <Copy size={21} />
              </button>
            </div>
          </div>

          {/* Social links */}
          <div className="flex flex-wrap items-center gap-x-7 gap-y-5">
            {socialLinks.map(({ name, url, icon: Icon }) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-base font-medium transition-colors hover:text-gray-400"
              >
                <Icon size={22} />
                {name}
              </a>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE - CONTACT FORM */}
        <form
          onSubmit={handleSendMessage}
          className="flex flex-col gap-10"
        >
          <div className="grid grid-cols-1 gap-9 sm:grid-cols-2">

            {/* Name */}
            <div>
              <label
                htmlFor="senderName"
                className="mb-5 block text-sm font-semibold"
              >
                Your name
              </label>

              <input
                id="senderName"
                name="senderName"
                type="text"
                value={formData.senderName}
                onChange={handleChange}
                placeholder="What should I call you?"
                minLength={2}
                required
                className="w-full border-b border-border bg-transparent pb-5 text-lg text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
              />
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="senderEmail"
                className="mb-5 block text-sm font-semibold"
              >
                Email address
              </label>

              <input
                id="senderEmail"
                name="senderEmail"
                type="email"
                value={formData.senderEmail}
                onChange={handleChange}
                placeholder="you@company.com"
                required
                className="w-full border-b border-border bg-transparent pb-5 text-lg text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
              />
            </div>
          </div>

          {/* Message */}
          <div>
            <label
              htmlFor="message"
              className="mb-5 block text-sm font-semibold"
            >
              What do you have in mind?
            </label>

            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="A little about your opportunity or project..."
              minLength={2}
              required
              rows={5}
              className="w-full resize-y border-b border-border bg-transparent pb-5 text-lg text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="flex w-fit items-center gap-5 rounded-lg bg-primary px-7 py-5 font-semibold text-primary-foreground transition-all hover:-translate-y-1 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Sending..." : "Create email draft"}
            <ArrowUpRight size={23} />
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;