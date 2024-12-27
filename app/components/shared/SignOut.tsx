"use client";

import { useState, useEffect } from "react";
import { FaSignOutAlt } from "react-icons/fa";
import useSignOut from "@/app/hooks/useSignOut";
import useUser from "@/app/hooks/useUser";

const UserProfile = () => {
  const [isFlyoutVisible, setIsFlyoutVisible] = useState(false);
  const [profileState, setProfileState] = useState({
    displayName: "",
    email: "",
    profilePicture: "",
    initials: "",
  });

  const { user } = useUser();
  const signOut = useSignOut();

  useEffect(() => {
    if (user) {
      const profileData = user?.linkedIn || user?.google;

      if (profileData) {
        const fullName =
          profileData?.displayName ||
          `${profileData?.firstName || ""} ${
            profileData?.lastName || ""
          }`.trim();

        const initials = fullName
          ? fullName
              .split(" ")
              .map((name) => name.charAt(0).toUpperCase())
              .join("")
          : "";

        setProfileState({
          displayName: fullName,
          email: profileData?.email,
          profilePicture: profileData?.profilePicture || profileData?.photoURL,
          initials,
        });
      }
    }
  }, [user]);

  const toggleFlyout = () => {
    setIsFlyoutVisible((prev) => !prev);
  };

  const handleSignOut = async () => {
    await signOut(user);
  };

  const { displayName, email, profilePicture, initials } = profileState;

  return (
    <div className="relative top flex gap-[8px] w-full" onClick={toggleFlyout}>
        {profilePicture ? (
          <img
            src={profilePicture}
            alt="Profile"
            className="w-[40px] h-[40px] rounded-full"
          />
        ) : (
        <div className="flex items-center justify-center text-[14px] font-[700] text-white bg-[#6B41F6] p-[6px] rounded-[4px] text-center">
          <p className="w-[40px] h-[40px] flex items-center justify-center bg-[#6B41F6] text-white rounded-full">
            {initials}
          </p>
        </div>
        )}
      

      <div className="section-wrapper flex justify-between items-center w-full">
        <div className="section w-full cursor-pointer">
          <p className="text-[14px] font-[700] leading-[19.6px] text-[#11092D]">
            {displayName}
          </p>
          <p className="text-[12px] font-[500] leading-[19.6px] text-[#928E9E]">
            {email}
          </p>
        </div>
      </div>

      {isFlyoutVisible && (
        <div
          onClick={handleSignOut}
          className="absolute -top-[60px] left-0 w-full bg-white shadow-lg rounded-md p-[10px] flex items-center justify-between cursor-pointer transition-opacity duration-300 ease-in-out opacity-100"
          style={{
            opacity: 1,
            transform: "translateY(0)",
            transition: "transform 0.3s ease, opacity 0.3s ease",
          }}
        >
          <p className="text-[14px] font-[500] text-[#6B41F6]">Sign Out</p>
          <FaSignOutAlt className="text-rose-600" />
        </div>
      )}
    </div>
  );
};

export default UserProfile;
