import caravanImg from "../../assets/svg/partners/caravan.svg";
import dogsImg from "../../assets/svg/partners/dogs.svg";
import wildbeastImg from "../../assets/svg/partners/wildbeast.svg";
import lesconeImg from "../../assets/svg/partners/lescone.svg";
import surfbotImg from "../../assets/svg/partners/surfbot.svg";

const partnersInfo = [
  {
    icon: caravanImg,
    description: "Caravan",
  },
  {
    icon: dogsImg,
    description: "Dogs",
  },
  {
    icon: wildbeastImg,
    description: "Wildbeast",
  },
  {
    icon: lesconeImg,
    description: "LeScone",
  },
  {
    icon: surfbotImg,
    description: "Surfbot",
  },
];

const Partners = () => {
  return (
    <section className="custom-container mb-12 sm:mb-16">
      <ul className="py-4 sm:py-8 flex flex-col sm:flex-row sm:gap-8 justify-center sm:justify-between items-center content-center max-sm:divide-y-2 divide-verde-900 sm:border-y-2 border-verde-900">
        {partnersInfo.map((p) => (
          <li key={p.description} className="p-4 ">
            <img src={p.icon} alt={p.description} className="max-h-8"/>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Partners;
