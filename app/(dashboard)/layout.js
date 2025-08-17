import React from "react";
import Sidebar from "@/components/Sidebar";
import { FaBarsStaggered } from "react-icons/fa6";

const layout = ({ children }) => {
  return (
    <div className="drawer lg:drawer-open">
      <input type="checkbox" id="my-drawer-2" className="drawer-toggle" />
      <div className="drawer-content">
        <label
          htmlFor="my-drawer-2"
          className="drawer-button lg:hidden fixed top-4 right-4 z-50 bg-base-100 p-2 rounded-lg shadow-md"
        >
          <FaBarsStaggered className="w-6 h-6 text-primary" />
        </label>
        <div className="bg-base-200 px-4 sm:px-8 py-6 sm:py-12 min-h-screen w-full max-w-full overflow-x-hidden">
          <div className="w-full max-w-full">{children}</div>
        </div>
      </div>
      <div className="drawer-side">
        <label
          htmlFor="my-drawer-2"
          aria-label="close sidebar"
          className="drawer-overlay"
        ></label>
        <Sidebar />
      </div>
    </div>
  );
};

export default layout;
