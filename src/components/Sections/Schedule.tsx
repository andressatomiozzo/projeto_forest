import morningSvg from "../../assets/svg/morning.svg";
import daySvg from "../../assets/svg/day.svg";
import nightSvg from "../../assets/svg/night.svg";

const scheduleInfo = [
  {
    svg: morningSvg,
    dayPart: "Amanhecer",
    description: "Desperte com o canto dos pássaros e participe das nossas caminhadas ao ar livre.",
    time: "05:40 - 07:00",
  },
  {
    svg: daySvg,
    dayPart: "Meio-dia",
    description: "Explore nossas trilhas sombreadas e desfrute de um piquenique gourmet na natureza.",
    time: "12:00 - 14:00",
  },
  {
    svg: nightSvg,
    dayPart: "Anoitecer",
    description: "Termine seu dia com nossa sessão de observação de estrelas.",
    time: "19:00 - 21:00",
  },
];

const Schedule = () => {
  return (
    <section className="custom-container mb-12 sm:mb-16 sm:py-16 bg-[url(/src/assets/svg/pattern.svg)] bg-no-repeat bg-contain bg-center">
      <p className="text-verde-200 mb-4 text-sm text-center tracking-widest uppercase">Ciclo natural</p>
      <h2 className="mb-8 text-4xl sm:text-6xl text-balance text-center">Ritmo da Floresta</h2>
      <div className="grid sm:grid-cols-3 gap-4 sm:gap-8 sm:*:even:translate-y-12 sm:*:even:hover:translate-y-10 sm:*:odd:hover:-translate-y-2 *:transition-transform">
        {scheduleInfo.map((s) => (
          <div key={s.dayPart} className="bg-verde-900 p-6 sm:p-8 grid gap-4 rounded-xl">
            <div className="neon size-10 flex items-center justify-center">
              <img src={s.svg} alt={`${s.dayPart} imagem`} />
            </div>
            <h3 className="text-2xl">{s.dayPart}</h3>
            <p className="text-gray-400 text-balance">{s.description}</p>
            <span className="text-verde-300">{s.time}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Schedule;
