import React from "react";
import SidebarHeader from "./SidebarHeader";
import NavLinks from "./NavLinks";
import MemberProfile from "./MemberProfile";

const Sidebar = () => {
  return (
    <div className="px-3 sm:px-4 w-72 sm:w-80 min-h-full bg-base-300 py-8 sm:py-12 grid grid-rows-[auto,1fr,auto]">
      {/* First Row (Sidebar Header) */}
      <SidebarHeader />
      {/* Second Row (NavLinks)*/}
      <NavLinks />
      {/* Third Row (MemberProfile) */}
      <MemberProfile />
    </div>
  );
};

export default Sidebar;
