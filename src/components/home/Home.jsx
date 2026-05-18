import React from "react";
import me from "../../assets/me/Gemini_Generated_Image_gd53xugd53xugd53(1).png";
import CV from "../../assets/CV/Abdulrahman Karam CV.pdf";
import "./home.css";
import HomeSocials from "./HomeSocials";

export default function Home() {
    return (
        <div className="home">
            <div className="container home-contianer">
                <h4>Hello I`m</h4>
                <h1>Abdulrahman Karam</h1>
                <h4 className="text-light">Full Stack Developer</h4>

                <div className="btns">
                    <a href={CV} download className="btn">
                        Download CV
                    </a>
                    <a href="#" className="btn btn-primary">
                        Let's talk
                    </a>
                </div>

                <div className="me">
                    <img src={me} alt="" srcset="" />
                </div>

                <a href="#about" className="scroll_down">
                    Scroll Down
                </a>

                <HomeSocials />
            </div>
        </div>
    );
}
