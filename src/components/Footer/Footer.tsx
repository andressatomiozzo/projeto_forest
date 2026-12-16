import logoImg from "../../assets/svg/logo.svg";

const Footer = () => {
  return (
    <footer className="custom-container pb-8">
      <h2 className="sr-only">Mais informações</h2>
      <div className="bg-verde-900 p-6 sm:p-12 mb-8 grid gap-8 lg:grid-cols-2 rounded-2xl ">
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-12">
          <div>
            <h3 className="text-xl mb-4">Endereço</h3>
            <p className="text-gray-400 grid">
              <span>Rua da Mata, 123 </span>
              <span>Floresta Nacional </span>
              <span>Rio de Janeiro - RJ</span>
            </p>
          </div>
          <div>
            <h3 className="text-xl mb-4">Contato</h3>
            <p className="text-gray-400 grid">
              <span>contato@forest.com </span>
              <span>+55 21 99999-9999</span>
            </p>
          </div>
        </div>
        <div className="lg:place-self-end grid gap-4">
          <a href="#">
            <img src={logoImg} alt="Forest Logo" />
          </a>
          <p className="text-gray-400">Conecte-se com a natureza</p>
        </div>
      </div>
      <div className="text-gray-400 flex flex-col sm:flex-row-reverse justify-between gap-8 text-sm">
        <ul className="flex gap-4 justify-center">
          <li>
            <a href="#" className="p-2 hover:text-verde-300">Instagram</a>
          </li>
          <li>
            <a href="#" className="p-2 hover:text-verde-300">LinkedIn</a>
          </li>
          <li>
            <a href="#" className="p-2 hover:text-verde-300">Facebook</a>
          </li>
        </ul>
        <p className="text-center">&copy; 2024 Forest. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;
