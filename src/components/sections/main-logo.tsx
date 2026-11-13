"use client";

import React from "react";

const MainLogo = () => {
  return (
    <div
      className="mt-4 mb-12 w-full flex justify-center cursor-pointer"
      onClick={() => window.parent.postMessage({ type: "OPEN_EXTERNAL_URL", data: { url: "https://gloffers.com" } }, "*")}
    >
      <img
        src="/swarlogo.png"
        alt="Swarovski Logo"
        className="h-10 sm:h-14 w-auto object-contain transition-all duration-700 hover:brightness-110"
      />
    </div>
  );
};

export default MainLogo;