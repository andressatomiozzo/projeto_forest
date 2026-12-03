import React from "react";
import useMedia from "../../hooks/useMedia";

const Header = () => {
  const mediaLg = useMedia("(min-width: 64rem)");

  console.log(mediaLg);

  return (
    <>
      <div className="text-verde-300 flex gap-0.5 justify-center">
        <span className="bg-verde-900 relative py-2 px-4 pl-6 rounded-l-lg">
          <span className="neon absolute top-[calc(50%-0.25rem)] -left-1 size-2 rounded-full"></span>
          Quinta
        </span>
        <span className="bg-verde-900 py-2 px-4">27º</span>
        <span className="bg-verde-900 py-2 px-4 rounded-r-lg">emoji</span>
      </div>
      <header>
        <a href="#"></a>
      </header>
      {!mediaLg && <p>oie</p>}
    </>
  );
};

export default Header;
