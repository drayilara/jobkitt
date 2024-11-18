import React from "react";

const ContentWrapper = ({ children }) => {
  return (
    <div className="flex items-center justify-center h-max-content">
      {children}
    </div>
  );
};

export default ContentWrapper;
