import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  clearAllUserErrors,
  getUser,
  resetProfile,
  updateProfile,
} from "@/store/slices/userSlice";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { Textarea } from "@/components/ui/textarea";
import SpecialLoadingButton from "./SpecialLoadingButton";


const UpdateProfile = () => {
  const { user, loading, error, isUpdated, message } = useSelector(
    (state) => state.user,
  );

  const [fullName, setFullName] = useState(user && user.fullName);
  const [email, setEmail] = useState(user && user.email);
  const [phone, setPhone] = useState(user && user.phone);
  const [aboutMe, setAboutMe] = useState(user && user.aboutMe);
  const [portfolioURL, setPortfolioURL] = useState(user && user.portfolioURL);
  const [linkedInURL, setLinkedInURL] = useState(
    user && (user.linkedInURL === "undefined" ? "" : user.linkedInURL),
  );
  const [gitHubURL, setGitHubURL] = useState(
    user && (user.gitHubURL === "undefined" ? "" : user.gitHubURL),
  );
  const [avatar, setAvatar] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(
    user && user.avatar && user.avatar.url,
  );
  const [resume, setResume] = useState(null);
  const [resumePreview, setResumePreview] = useState(
    user && user.resume && user.resume.url,
  );

  const dispatch = useDispatch();

  const avatarHandler = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image.");
      return;
    }

    setAvatarPreview(URL.createObjectURL(file));
    setAvatar(file);
  };

  const resumeHandler = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== "application/pdf") {
      toast.error("Please select a PDF file.");
      return;
    }

    setResumePreview(URL.createObjectURL(file));
    setResume(file);
  };

  const handleUpdateProfile = () => {
    const formData = new FormData();
    formData.append("fullName", fullName);
    formData.append("email", email);
    formData.append("phone", phone);
    formData.append("aboutMe", aboutMe);
    formData.append("portfolioURL", portfolioURL);
    formData.append("linkedInURL", linkedInURL);
    formData.append("gitHubURL", gitHubURL);
    if (avatar) {
      formData.append("avatar", avatar);
    }
    if (resume) {
      formData.append("resume", resume);
    }
    dispatch(updateProfile(formData));
  };

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearAllUserErrors());
    }

    if (isUpdated) {
      toast.success(message || "Profile updated successfully!");
      dispatch(getUser());
      dispatch(resetProfile());
    }
  }, [dispatch, error, isUpdated, message]);

  useEffect(() => {
    if (user) {
      setFullName(user.fullName || "");
      setEmail(user.email || "");
      setPhone(user.phone || "");
      setAboutMe(user.aboutMe || "");
      setPortfolioURL(user.portfolioURL || "");
      setLinkedInURL(user.linkedInURL || "");
      setGitHubURL(user.gitHubURL || "");
      setAvatarPreview(user.avatar?.url || "");
      setResumePreview(user.resume?.url || "");
    }
  }, [user]);

  return (
    <>
      <div className="w-full h-full">
        <div>
          <div className="grid w-full gap-6">
            <div className="grid gap-2">
              <h1 className="text-3xl font-bold">Update Profile</h1>
              <p className="text-balance text-muted-foreground">
                Update Your Profile Here
              </p>
            </div>
            <div className="grid gap-4">
              <div className="flex items-start lg:justify-between lg:items-center flex-col lg:flex-row gap-5">
                <div className="grid gap-2 w-full sm:w-72">
                  <Label>Profile Image</Label>

                  <div className="relative w-full sm:w-72 h-72 group overflow-hidden rounded-2xl">
                    <img
                      src={avatarPreview || "/avatarHolder.jpg"}
                      alt="avatar"
                      className="w-full h-full object-cover"
                    />

                    <label
                      htmlFor="avatar-upload"
                      className="absolute inset-0 flex items-center justify-center
                      bg-black/50 text-white opacity-0 group-hover:opacity-100
                        transition-opacity cursor-pointer"
                    >
                      Change Profile Image
                    </label>

                    <input
                      id="avatar-upload"
                      type="file"
                      accept="image/*"
                      onChange={avatarHandler}
                      className="hidden"
                    />
                  </div>
                </div>
                <div className="grid gap-2 w-full sm:w-72">
                  <Label>Resume</Label>

                  <div className="relative w-full sm:w-72 h-72 group overflow-hidden rounded-2xl border">
                    {resumePreview ? (
                      <iframe
                        src={resumePreview}
                        title="Resume Preview"
                        className="w-full h-full pointer-events-none"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-muted">
                        <p className="text-muted-foreground">
                          No Resume Uploaded
                        </p>
                      </div>
                    )}

                    <label
                      htmlFor="resume-upload"
                      className="absolute inset-0 flex items-center justify-center
                     bg-black/50 text-white opacity-0 group-hover:opacity-100
                      transition-opacity cursor-pointer"
                    >
                      Change Resume
                    </label>

                    <Input
                      id="resume-upload"
                      type="file"
                      accept="application/pdf"
                      onChange={resumeHandler}
                      className="hidden"
                    />
                  </div>

                  {resumePreview && (
                    <a
                      href={resumePreview}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-blue-600 hover:underline"
                    >
                      View Resume
                    </a>
                  )}
                </div>
              </div>
              <div className="grid gap-2">
                <Label>Full Name</Label>
                <Input
                  type="text"
                  className="Your Full Name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <Label>Email</Label>
                <Input
                  type="email"
                  className="Your Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <Label>Phone</Label>
                <Input
                  type="text"
                  className="Phone Number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <Label>About Me</Label>
                <Textarea
                  className="About Me"
                  value={aboutMe}
                  onChange={(e) => setAboutMe(e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <Label>Portfolio URL</Label>
                <Input
                  type="text"
                  className="Portfolio URL"
                  value={portfolioURL}
                  onChange={(e) => setPortfolioURL(e.target.value)}
                />
              </div>

              <div className="grid gap-2">
                <Label>LinkedIn URL</Label>
                <Input
                  type="text"
                  className="LinkedIn URL"
                  value={linkedInURL}
                  onChange={(e) => setLinkedInURL(e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <Label>Github URL</Label>
                <Input
                  type="text"
                  className="Github URL"
                  value={gitHubURL}
                  onChange={(e) => setGitHubURL(e.target.value)}
                />
              </div>

              {!loading ? (
                <Button
                  onClick={() => handleUpdateProfile()}
                  className="w-full"
                >
                  Update Profile
                </Button>
              ) : (
                <SpecialLoadingButton content={"Updating"} />
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default UpdateProfile;