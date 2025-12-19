// import { useState } from 'react'
import { useEffect, useState } from "react";
import "./App.css";
import Features from "./components/Features";
import Footer from "./components/footer";
import Hero from "./components/Hero";
import NavBar from "./components/NavBar";
import Pricings from "./components/Pricings";
import Testimonials from "./components/TESIMONIALS";

const App = () => {
   const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 50);
    }

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <div className="bg-slate-950 text-white overflow-hidden min-h-screen">
      <NavBar scrolled={scrolled}/>
      <Hero />
      <Features />
      <Pricings />
      <Testimonials />
      <Footer/>
    </div>
  );
};
export default App;
// Export default App;
