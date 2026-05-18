import React, { useEffect, useState } from "react";
import "./nav.css";

import {
    AiOutlineHome,
    AiOutlineUser,
    AiOutlineFundProjectionScreen,
} from "react-icons/ai";

import { BiBook } from "react-icons/bi";

import { RiMessage3Line, RiServiceLine } from "react-icons/ri";

function Nav() {
    const [activeNav, setActiveNav] = useState("#home");

    useEffect(() => {
        const sections = document.querySelectorAll("section");

        const handleScroll = () => {
            let current = "";

            sections.forEach((section) => {
                const sectionTop = section.offsetTop - 200;

                if (window.scrollY >= sectionTop) {
                    current = `#${section.getAttribute("id")}`;
                }
            });

            setActiveNav(current);
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <nav className="nav">
            <a href="#home" className={activeNav === "#home" ? "active" : ""}>
                <AiOutlineHome />
            </a>

            <a href="#about" className={activeNav === "#about" ? "active" : ""}>
                <AiOutlineUser />
            </a>

            <a
                href="#skills"
                className={activeNav === "#skills" ? "active" : ""}
            >
                <BiBook />
            </a>

            <a
                href="#services"
                className={activeNav === "#services" ? "active" : ""}
            >
                <RiServiceLine />
            </a>

            <a
                href="#projects"
                className={activeNav === "#projects" ? "active" : ""}
            >
                <AiOutlineFundProjectionScreen />
            </a>

            <a
                href="#contact"
                className={activeNav === "#contact" ? "active" : ""}
            >
                <RiMessage3Line />
            </a>
        </nav>
    );
}

export default Nav;
