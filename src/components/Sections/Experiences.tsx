import canoeingImg from "../../assets/images/canoeing.jpg";
import wildlifeImg from "../../assets/images/wildlife.jpg";
import nightObservationImg from "../../assets/images/night-observation.jpg";

const expInfo = [
  {
    title: "Observação noturna",
    description: "Explore a vida selvagem em seu habitat natural sob as estrelas.",
  },
  {
    title: "Vida selvagem",
    description: "Observe a vida selvagem em seu habitat natural.",
  },
  {
    title: "Canoagem",
    description: "Conquiste novos horizontes com nossa equipe especializada.",
  },
];

const expImages = [
  {
    src: canoeingImg,
    description: "Canoagem",
  },
  {
    src: nightObservationImg,
    description: "Observação Noturna",
  },
  {
    src: wildlifeImg,
    description: "Vida selvagem",
  },
];

const Experiences = () => {
  return (
    <section className="custom-container mb-12 sm:mb-16 grid sm:grid-cols-2 gap-8">
      <div className="bg-verde-900 p-6 sm:p-8 rounded-xl">
        <p className="text-verde-200 mb-4 text-sm tracking-widest uppercase">Experiência explusivas</p>
        <h2 className="mb-8 text-3xl sm:text-4xl lg:text-5xl text-balance capitalize">Escolha sua próxima aventura</h2>

        {expInfo.map((e) => (
          <div key={e.title}>
            <h3 className="text-xl mb-2 flex items-center gap-4 hover:*:first:w-10">
              <span className="neon w-6 transition-[width] h-0.5 inline-block"></span>
              {e.title}
            </h3>
            <p className="text-gray-400 pl-10 mb-8 text-balance">{e.description}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 *:even:row-span-2 gap-4">
        {expImages.map((img) => (
          <div key={img.description} className="group relative cursor-pointer rounded-xl overflow-hidden">
            <img
              src={img.src}
              alt={img.description}
              className="size-full object-cover transition-transform group-hover:scale-110"
            />
            <span className="bg-linear-to-t from-verde-950/80 p-4 absolute inset-0 flex items-end opacity-0 transition-opacity group-hover:opacity-100">
              {img.description}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experiences;
