import React from "react";
import { BsInfoCircle } from "react-icons/bs";

const InfoBanner = ({ message = "Upload may take up to 30s, please be patient." }) => {
    return (
        <div className="border border-indigo-600 flex items-center justify-center gap-2 px-2 py-1 rounded-[8px] bg-indigo-200 text-indigo-700 text-[12px]">
            <BsInfoCircle />
            <p>{message}</p>
        </div>
    );
};

export default InfoBanner;
