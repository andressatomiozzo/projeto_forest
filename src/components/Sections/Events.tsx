import EventsCards from "./EventsCards";

const Events = () => {
  return (
    <section className="py-12 sm:py-16 mb-12 sm:mb-16 bg-verde-900">
      <div className="custom-container m-auto">
        <p className="text-verde-200 mb-4 text-sm text-center tracking-widest uppercase">Conecte-se com a natureza</p>
        <h2 className="mb-8 mx-auto max-w-3xl text-4xl sm:text-6xl text-center text-balance capitalize">
          Cada som, cada momento, uma nova descoberta
        </h2>
        <div className="overflow-x-auto snap-x snap-mandatory pb-4 grid grid-cols-[repeat(3,minmax(300px,1fr))] gap-4 sm:gap-8">
          <EventsCards
            title="Lua Nova"
            date={new Date(2049, 2, 23)}
            description="Melhor período para observação astronômica. O Céu estará claro e as estrelas visíveis."
          />
          <EventsCards
            title="Aurora boreal"
            date={new Date(2049, 3, 15)}
            description="Melhor período para observação da Aurora Boreal, o céu estará iluminado pelas estrelas."
          />
          <EventsCards
            title="Chuva de meteoros"
            date={new Date(2049, 7, 18)}
            description="Melhor período para observação da Chuva de Meteoros, o céu estará iluminado pelas estrelas."
          />
        </div>
      </div>
    </section>
  );
};

export default Events;
