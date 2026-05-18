import React from "react";
import "./footer.css";

import { BsGithub, BsLinkedin, BsWhatsapp } from "react-icons/bs";

import { MdOutlineEmail } from "react-icons/md";

function Footer() {
    return (
        <footer className="footer">
            <a href="#home" className="footer_logo">
                Abdulrahman
            </a>

            <ul className="footer_links">
                <li>
                    <a href="#home">Home</a>
                </li>
                <li>
                    <a href="#about">About</a>
                </li>
                <li>
                    <a href="#skills">Skills</a>
                </li>
                <li>
                    <a href="#projects">Projects</a>
                </li>
                <li>
                    <a href="#contact">Contact</a>
                </li>
            </ul>

            <div className="footer_socials">
                <a href="https://github.com/AbdulRhmanKaram" target="_blank">
                    <BsGithub />
                </a>

                <a
                    href="https://www.linkedin.com/in/abdulrahman-karam-848337404"
                    target="_blank"
                >
                    <BsLinkedin />
                </a>

                <a href="mailto:abdo.karam.dev@gmail.com" target="_blank">
                    <MdOutlineEmail />
                </a>
                <a href="https://wa.me/201279608600" target="_blank">
                    <BsWhatsapp />
                </a>
            </div>

            <div className="footer_copy">
                <small>© 2026 Abdulrahman Karam. All rights reserved.</small>
            </div>
        </footer>
    );
}

export default Footer;
