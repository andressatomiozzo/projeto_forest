const contactsInfo = [
  {
    title: "Base",
    info: "Rua da Mata, 123 - Floresta Nacional - RJ",
  },
  {
    title: "Email",
    info: "contato@forest.com",
  },
  {
    title: "Telefone",
    info: "21 99999-9999",
  },
];

const Contacts = () => {
  return (
    <section className="custom-container mb-12 sm:mb-16 grid lg:grid-cols-2 gap-8">
      <div>
        <h2 className="text-verde-300 mb-4 text-4xl">Nossos Contatos</h2>
        <p className="text-gray-200 text-balance mb-8">
          Tem interesse em passar uma temporada na Forest? Entre em contato com a gente por telefone ou email.
        </p>
        <div className="grid gap-4">
          {contactsInfo.map((i) => (
            <div key={i.title}>
              <span className="neon w-6 h-0.5 inline-block"></span>
              <h3 className="text-verde-300 mb-2 text-2xl">{i.title}</h3>
              <p className="text-gray-300">{i.info}</p>
            </div>
          ))}
        </div>
      </div>
      <form className="bg-verde-900 p-4 lg:p-8 grid gap-4 rounded-xl shadow-2xl">
        <div className="grid gap-1">
          <label htmlFor="name">Nome</label>
          <input
            type="text"
            id="name"
            name="name"
            className="bg-verde-800 p-2 border-2 border-verde-800 focus:outline-2 outline-verde-400 rounded-md"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-1">
            <label htmlFor="email">E-mail</label>
            <input
              type="email"
              id="email"
              name="email"
              className="bg-verde-800 p-2 border-2 border-verde-800 focus:outline-2 outline-verde-400 rounded-md"
            />
          </div>
          <div className="grid gap-1">
            <label htmlFor="telephone">Telefone</label>
            <input
              type="text"
              id="telephone"
              name="telephone"
              placeholder="(21) 99999-9999"
              className="bg-verde-800 p-2 border-2 border-verde-800 focus:outline-2 outline-verde-400 rounded-md"
            />
          </div>
        </div>
        <div className="grid gap-1">
          <label htmlFor="message">Message</label>
          <textarea
            name="message"
            id="message"
            rows={5}
            className="bg-verde-800 p-2 border-2 border-verde-800 focus:outline-2 outline-verde-400 rounded-md resize-none"
          ></textarea>
        </div>
        <button className="button neon place-self-start">Enviar E-mail</button>
      </form>
    </section>
  );
};

export default Contacts;
