import React from "react";

import Home from "./components/home/Home";
import About from "./components/about/About";
import Skils from "./components/skils/skils";
import Service from "./components/service/Service";
import Projects from "./components/projects/Projects";
import Contact from "./components/contact/Contact";
import Nav from "./components/nav/Nav";
import Footer from "./components/footer/Footer";

import "./index.css";

function App() {
    return (
        <>
            <Home />

            <About />

            <Skils />

            <Service />

            <Projects />

            <Contact />

            <Footer />

            <Nav />
        </>
    );
}

export default App;
