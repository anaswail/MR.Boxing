import About from "./componenets/sections/About";
import Gallery from "./componenets/sections/Gallery";
import Hero from "./componenets/sections/Hero";
import Packages from "./componenets/sections/Packages";
import Footer from "./componenets/shared/Footer";
import Header from "./componenets/shared/Header";

function App() {
  return (
    <div className=" bg-black w-full flex flex-col items-center justify-start ">
      <Header />
      <Hero />
      <About />
      <Packages />
      <Gallery />
      <Footer />
    </div>
  );
}

export default App;
