import Navbar from "@/component/Navbar";
import React from "react";

const CommonLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <Navbar />
      {children}
      <footer className="text-center text-4xl my-5">this is footer</footer>
    </div>
  );
};

export default CommonLayout;
