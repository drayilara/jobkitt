import { useState } from "react";
import { FaSignOutAlt } from "react-icons/fa"; // Sign-out icon

const UserProfile = ({ user }) => {
  const [isFlyoutVisible, setIsFlyoutVisible] = useState(false);

  const toggleFlyout = () => {
    setIsFlyoutVisible((prevState) => !prevState);
  };

  const signOut = () => {
    // Handle the sign-out logic here (e.g., clear user session, redirect to login)
    console.log("User signed out");
  };

  // Determine if user is from LinkedIn or Google
  const profileData = user?.linkedIn || user?.google;

  // Get user profile info (either from LinkedIn or Google)
  const displayName =
    profileData?.displayName ||
    `${profileData?.firstName || ""} ${profileData?.lastName || ""}`;
  const email = profileData?.email;
  const profilePicture = profileData?.profilePicture || profileData?.photoURL;

  // Fallback to initials if no profile picture
  const initials = displayName
    ? displayName
        .split(" ")
        .map((name) => name.charAt(0).toUpperCase())
        .join("")
    : "";

  return (
    <div className="relative top flex gap-[8px] w-full" onClick={toggleFlyout}>
      {/* Profile Picture or Initials */}
      {displayName ||
        (profilePicture && (
          <div className="flex items-center justify-center text-[14px] font-[700] text-white bg-[#6B41F6] p-[6px] rounded-[4px] text-center">
            {profilePicture ? (
              <img
                src={profilePicture}
                alt="Profile"
                className="w-[40px] h-[40px] rounded-full"
              />
            ) : (
              <p className="w-[40px] h-[40px] flex items-center justify-center bg-[#6B41F6] text-white rounded-full">
                {initials}
              </p> // Initials if no image
            )}
          </div>
        ))}

      {/* User Info */}
      <div className="section-wrapper flex justify-between items-center w-full">
        <div className="section w-full cursor-pointer">
          {(displayName || profilePicture) ? (
            <>
              <p className="text-[14px] font-[700] leading-[19.6px] text-[#11092D]">
                {displayName}
              </p>
              <p className="text-[12px] font-[500] leading-[19.6px] text-[#928E9E]">
                {email}
              </p>
            </>
          ) : (
            // Only show email if no profile info available
            <p className="text-[14px] font-[700] leading-[19.6px] text-[#11092D]">
              {email}
            </p>
          )}
        </div>
      </div>

      {/* Flyout Menu */}
      {isFlyoutVisible && (
        <div
          className="absolute -top-[60px] left-0 w-full bg-white shadow-lg rounded-md p-[10px] flex items-center justify-between cursor-pointer transition-opacity duration-300 ease-in-out opacity-100"
          onClick={signOut}
          style={{
            opacity: isFlyoutVisible ? 1 : 0, // Handle opacity transition
            transform: isFlyoutVisible ? "translateY(0)" : "translateY(-10px)", // Add flyout movement
            transition: "transform 0.3s ease, opacity 0.3s ease", // Smooth animation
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
