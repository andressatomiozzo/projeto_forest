import React from "react";

type IEventsCards = {
  title: string;
  date: Date;
  description: string;
};

const EventsCards = ({ title, date, description }: IEventsCards) => {
  const day = date.toLocaleDateString("pt-BR", { day: "numeric" });
  const fullMY = date.toLocaleDateString("pt-BR", { month: "long", year: "numeric" }).replace(" de ", " ");
  const shortMY = date.toLocaleDateString("pt-BR", { month: "numeric", year: "numeric" });

  console.log(day, fullMY);
  return (
    <div className="bg-verde-800 p-4 sm:p-8 grid gap-4 rounded-xl snap-center">
      <h3 className="text-verde-300 font-serif text-2xl capitalize">{title}</h3>
      <div className="flex flex-col">
        <span className="font-serif text-5xl">{day}</span>
        <span className="text-xl">{fullMY}</span>
      </div>
      <p className="text-gray-300 text-balance">{description}</p>
      <a href="#" className="button neon justify-self-start self-end">Reservar {shortMY}</a>
    </div>
  );
};

export default EventsCards;
