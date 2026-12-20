
import About from "./components/About/About";
import Contact from "./components/Contact/Contact";
import Food from "./components/Food/Food";
import Footer from "./components/Footer/Footer";
import Hero from "./components/Hero/Hero";
import Instagram from "./components/Instagram/Instagram";
import Navbar from "./components/Navbar/Navbar";
import Travel from "./components/Travel/Travel";

function App() {
  return (
    <>
      <Navbar />
      <Hero/>
      <About/>
      <Travel/>
      <Food/>
      <Instagram/>
      <Contact/>
      <Footer/>
      
    </>
  );
}

export default App;
