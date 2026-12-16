import React, { type ButtonHTMLAttributes } from "react";
import useMedia from "../../hooks/useMedia";

import LogoIcon from "../../assets/svg/logo.svg?react";
import Navigation from "./Navigation";

const Header = () => {
  const mediaLg = useMedia("(min-width: 64rem)");
  const [menu, setMenu] = React.useState(false);

  const handleOutideClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) setMenu(false);
  };

  return (
    <>
      <div className="text-verde-300 custom-container m-auto flex gap-0.5 justify-center md:justify-start">
        <span className="bg-verde-900 relative py-2 px-4 pl-6 rounded-l-lg capitalize">
          <span className="neon absolute top-[calc(50%-0.25rem)] -left-1 size-2 rounded-full"></span>
          Quinta
        </span>
        <span className="bg-verde-900 py-2 px-4">27º</span>
        <span className="bg-verde-900 py-2 px-4 rounded-r-lg">emoji</span>
      </div>
      <header className="custom-container m-auto flex justify-between lg:items-center mt-6 mb-8">
        <a href="./">
          <LogoIcon />
        </a>
        {!mediaLg && (
          <button
            onClick={() => setMenu((prev) => !prev)}
            className="neon text-verde-950 flex items-center gap-4 px-5 cursor-pointer"
          >
            Menu
            <span className="flex flex-col justify-between w-4 h-3 *:bg-verde-950 *:block *:h-0.5 *:rounded-md">
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>
        )}
        {!mediaLg && menu && (
          <div
            className="absolute top-0 left-0 w-full h-full backdrop-blur-md flex items-center z-40"
            onClick={handleOutideClick}
          >
            <Navigation />
          </div>
        )}
        {mediaLg && <Navigation />}
      </header>
    </>
  );
};

export default Header;
