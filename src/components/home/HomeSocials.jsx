import { FaLinkedin } from "react-icons/fa";
import { FaSquareGithub } from "react-icons/fa6";
import { FaFacebookSquare } from "react-icons/fa";
import { FaWhatsappSquare } from "react-icons/fa";
import { IoIosCall } from "react-icons/io";
import "./home.css";

function HomeSocials() {
    return (
        <div className="home-socials">
            <a
                href="https://www.linkedin.com/in/abdulrahman-karam-848337404"
                target="_blank"
            >
                <FaLinkedin />
            </a>
            <a href="https://github.com/AbdulRhmanKaram" target="_blank">
                <FaSquareGithub />
            </a>
            <a href="" target="_blank">
                <FaFacebookSquare />
            </a>
            <a href="https://wa.me/201279608600" target="_blank">
                <FaWhatsappSquare />
            </a>
            <a href="tel:+201279608600">
                <IoIosCall />
            </a>
        </div>
    );
}

export default HomeSocials;
