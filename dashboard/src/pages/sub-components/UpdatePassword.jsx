import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  clearAllUserErrors,
  getUser,
  resetProfile,
  updatePassword,
} from "@/store/slices/userSlice";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import SpecialLoadingButton from "./SpecialLoadingButton";

const UpdatePassword = () => {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");

  const {loading, error, isUpdated, message} = useSelector(
    (state) => state.user
  )
  const dispatch = useDispatch();
  const handleUpdatePassword = () => {
    dispatch(updatePassword(currentPassword, newPassword, confirmNewPassword))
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
  return (
    <>
      <div className="w-full h-full">
        <div>
          <div className="grid w-full gap-6">
            <div className="grid gap-2">
              <h1 className="text-3xl font-bold">Update Password</h1>
              <p className="text-balance text-muted-foreground">
                Update Your Dashboard Password
              </p>
            </div>
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label>Current Password</Label>
                <Input
                  type="text"
                  className="Your Full Name"
                  value={currentPassword}
                  placeholder="Enter Current Password"
                  onChange={(e) => setCurrentPassword(e.target.value)}
                />
              </div>

              <div className="grid gap-2">
                <Label>New Password</Label>
                <Input
                  type="text"
                  className="Your Full Name"
                  placeholder="Enter New Password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
              </div>

              <div className="grid gap-2">
                <Label>Confirm New Password</Label>
                <Input
                  type="text"
                  className="Your Full Name"
                  value={confirmNewPassword}
                  placeholder="Re-enter New Password"
                  onChange={(e) => setConfirmNewPassword(e.target.value)}
                />
              </div>

              {!loading ? (
                <Button
                  onClick={() => handleUpdatePassword()}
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

export default UpdatePassword;