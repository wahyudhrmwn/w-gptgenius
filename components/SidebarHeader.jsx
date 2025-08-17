import React from "react";
import { SiOpenaigym } from "react-icons/si";
import ThemeToggle from "./ThemeToggle";

const SidebarHeader = () => {
  return (
    <div className="flex items-center mb-3 sm:mb-4 gap-2 sm:gap-4 px-1 sm:px-4">
      <SiOpenaigym className="w-8 sm:w-10 h-8 sm:h-10 text-primary" />
      <h2 className="text-lg sm:text-xl font-extrabold text-primary mr-auto">
        GPTGenius
      </h2>
      <ThemeToggle />
    </div>
  );
};

export default SidebarHeader;
