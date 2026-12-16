import rubyImg from "../../assets/images/house1.jpg";
import emeraldImg from "../../assets/images/house2.jpg";
import saphireImg from "../../assets/images/house3.jpg";

const acomodationsBefenits = [
  "Experimente a natureza de perto",
  "Conecte-se com a natureza",
  "Desconecte-se do digital",
  "Observe a vida selvagem",
  "Escolha a sua cabine preferida",
];

const acomodationsImages = [
  {
    name: "Ruby",
    src: rubyImg,
    description: "Imagem da acomodação Ruby",
  },
  {
    name: "Emerald",
    src: emeraldImg,
    description: "Imagem da acomodação Emerald",
  },
  {
    name: "Saphire",
    src: saphireImg,
    description: "Imagem da acomodação Saphire",
  },
];

const Accommodations = () => {
  return (
    <section className="custom-container m-auto mb-12 sm:mb-16 pt-16 grid lg:grid-cols-[2fr_3fr] gap-8 radial-gradient">
      <div className="content-end bg-[url(/src/assets/svg/pattern.svg)] bg-no-repeat bg-contain bg-bottom-left">
        <h2 className="mb-8 text-4xl lg:text-5xl font-serif">Refúgio Natural</h2>
        <ul className="flex flex-col gap-4">
          {acomodationsBefenits.map((b) => (
            <li key={b} className="flex gap-4 items-center">
              <span className="neon w-6 h-0.5 inline-block"></span>
              {b}
            </li>
          ))}
        </ul>
      </div>
      <div className="grid grid-cols-[2fr_1fr] gap-4 sm:gap-8 *:first:col-span-full *:not-first:*:first:size-full">
        {acomodationsImages.map((img) => (
          <div className="grid *:col-start-1 *:row-start-1">
            <img src={img.src} alt={img.description} className="h-52 w-full object-cover rounded-xl" />
            <span className="bg-verde-950/60 m-2 px-4 py-2 self-start justify-self-end uppercase rounded-full text-sm/none">
              {img.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Accommodations;
