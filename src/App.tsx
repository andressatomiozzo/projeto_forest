import Header from "./components/Header/Header";
import Main from "./components/Main/Main";
import Accommodations from "./components/Sections/Accommodations";
import Events from "./components/Sections/Events";
import Experiences from "./components/Sections/Experiences";
import Schedule from "./components/Sections/Schedule";
import Contacts from "./components/Sections/Contacts";
import Partners from "./components/Sections/Partners";

const App = () => {
  return (
    <div className="bg-verde-800 flex flex-col gap-12 sm:gap-16">
      <Header />
      <Main />
      <Accommodations />
      <Events />
      <Experiences />
      <Schedule />
      <Contacts />
      <Partners />
    </div>
  );
};

export default App;
