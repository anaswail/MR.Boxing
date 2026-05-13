import About from "./componenets/sections/About";
import Hero from "./componenets/sections/Hero";
import Header from "./componenets/shared/Header";

function App() {
  return (
    <div className=" bg-black w-full flex flex-col items-center justify-start ">
      <Header />
      <Hero />
      <About />
    </div>
  );
}

export default App;
