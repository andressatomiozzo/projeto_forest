import Header from "./components/Header/Header";
import Main from "./components/Main/Main";
import Accommodations from "./components/Sections/Accommodations";
import Events from "./components/Sections/Events";
import Experiences from "./components/Sections/Experiences";
import Schedule from "./components/Sections/Schedule";
import Contacts from "./components/Sections/Contacts";
import Partners from "./components/Sections/Partners";
import Footer from "./components/Footer/Footer";

const App = () => {
  return (
    <div className="bg-verde-800">
      <Header />
      <Main />
      <Accommodations />
      <Events />
      <Experiences />
      <Schedule />
      <Contacts />
      <Partners />
      <Footer/>
    </div>
  );
};

export default App;
