import React, { useState, useEffect, useRef } from "react";
import Avatar from "@/app/components/icons/PurpleProfileAvatar";

const ProfileComponent = () => {
  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const nameRef = useRef(null);
  const companyRef = useRef(null);

  const handleNameInput = (e) => {
    setFullName(e.target.innerText);
  };

  const handleCompanyInput = (e) => {
    setCompany(e.target.innerText);
  };

  useEffect(() => {
    if (fullName === "") {
      nameRef.current.innerText = "Full name";
    }
    if (company === "") {
      companyRef.current.innerText = "Add company";
    }
  }, [fullName, company]);

  const handleFocus = (e) => {
    if (
      e.target.innerText === "Full name" ||
      e.target.innerText === "Add company"
    ) {
      e.target.innerText = "";
    }
  };

  const handleBlur = (e) => {
    if (e.target === nameRef.current && fullName.trim() === "") {
      e.target.innerText = "Full name";
    } else if (e.target === companyRef.current && company.trim() === "") {
      e.target.innerText = "Add company";
    }
  };

  return (
    <div className="flex items-center justify-start gap-[14px]">
      <div className="relative">
        <Avatar  width={64} height={64}/> 
        <span className="text-white text-[12px] font-[500] absolute bottom-2 left-[33%] cursor-pointer">Edit</span>
        <div style={{background: "linear-gradient(180deg, rgba(0, 0, 0, 0.00) 0%, rgba(0, 0, 0, 0.32) 100%)"}} className=" absolute top-0 left-0 w-full h-[64px] rounded-[13.5px]"></div>
      </div>
      <div className="py-[12px]">
        <div
          ref={nameRef}
          className="text-[32px] font-[600] text-jkitt-dark-100 mb-[4px]"
          contentEditable
          suppressContentEditableWarning
          onInput={handleNameInput}
          onFocus={handleFocus}
          onBlur={handleBlur}
          style={{ border: "none", outline: "none" }}
        >
          Full name
        </div>
        <div
          ref={companyRef}
          className="text-[14px] font-[500] text-jkitt-dark-100"
          contentEditable
          suppressContentEditableWarning
          onInput={handleCompanyInput}
          onFocus={handleFocus}
          onBlur={handleBlur}
          style={{ border: "none", outline: "none" }}
        >
          Add company
        </div>
      </div>
    </div>
  );
};

export default ProfileComponent;
