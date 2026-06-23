import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import Classes from "./components/Classes";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [activePage, setActivePage] = useState("Home");

  const navigate = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderPage = () => {
    switch (activePage) {
      case "Home":
        return <Home onNav={navigate} />;
      case "Services":
        return <Services onNav={navigate} />;
      case "Gallery":
        return <Gallery />;
      case "Classes":
        return <Classes onNav={navigate} />;
      case "Contact":
        return <Contact />;
      default:
        return <Home onNav={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar active={activePage} onNav={navigate} />
      <main className="flex-1">{renderPage()}</main>
      <Footer onNav={navigate} />
    </div>
  );
}
