import React from "react";

const links = [
  {
    link: "#accommodations",
    description: "Acomodações",
  },
  {
    link: "#events",
    description: "Eventos",
  },
  {
    link: "#experiences",
    description: "Experiências",
  },
  {
    link: "#contact",
    description: "Contato",
  },
];

const Navigation = () => {
  return (
    <nav className="w-full">
      <ul className="p-8 lg:p-2 flex flex-col lg:flex-row lg:gap-8 lg:justify-end text-xl *:not-first:border-t-2 *:not-first:lg:border-t-0 *:not-first:border-[#9f9f9f26] divide-pink-400">
        {links.map((l) => (
          <li key={l.link} className="max-lg:hover:bg-[#9f9f9f26] lg:hover:underline lg:hover:underline-offset-8 animate-slide-in divide-pink-400">
            <a href={l.link} className="p-4 block">
              {l.description}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navigation;
