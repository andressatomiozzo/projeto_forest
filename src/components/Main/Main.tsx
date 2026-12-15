import bgImg from "../../assets/images/florest.jpg";
import ArrowIcon from "../../assets/svg/arrow.svg?react";
import WildbeastIcon from "../../assets/svg/partners/wildbeast.svg?react";

const Main = () => {
  return (
    <main className="container m-auto">
      <div className="relative p-4 sm:px-8 pb-8 pt-12 sm:pt-64 rounded-2xl overflow-hidden *:not-first:relative *:not-first:z-10">
        <div>
          <img src={bgImg} alt="Imagem de fundo" className="absolute inset-0 size-full object-cover" />
          <div className="absolute inset-0 size-full bg-linear-to-t from-verde-950/80"></div>
        </div>
        <div className="bg-verde-950 mb-8 p-4 sm:py-1 sm:pr-1 pl-4 w-full sm:w-auto inline-flex flex-col sm:flex-row gap-2 sm:gap-8 items-start sm:items-center rounded-xl sm:rounded-full">
          vagas para dezembro abertas{" "}
          <a href="#" className="button neon inline-flex items-center gap-2">
            Reserve Hoje <ArrowIcon className="*:fill-current" />
          </a>
        </div>
        <h1 className="mb-8 sm:mb-20 font-serif text-balance max-w-screen-sm text-4xl sm:text-5xl">
          Venha experimentar a Vida na Floresta
        </h1>
        <div className="flex flex-col sm:flex-row gap-4 justify-between sm:items-end text-sm">
          <p>
            Melhores locais para visitar{" "}
            <a href="#" className="underline decoration-2 underline-offset-4 hover:no-underline">
              2049
            </a>
          </p>
          <div>
            <p className="uppercase mb-2">Recomendado por</p>
            <div className="flex gap-4">
              <WildbeastIcon className="w-28 h-auto" />
              <span>|</span>
              Revista Nacional
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Main;
