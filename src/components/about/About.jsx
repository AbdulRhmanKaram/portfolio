import React from "react";
import "./about.css";
import ImageMe from "../../assets/me-about.jpg";
import { FaAward } from "react-icons/fa";
import { FiUsers } from "react-icons/fi";
import { VscFolderLibrary } from "react-icons/vsc";
function About() {
    return (
        <section className="about" id="about">
            <div className="top_section">
                <h5>Get to know</h5>
                <h2>About Me</h2>
            </div>
            <div className="container about_coutainer">
                <div className="about_me">
                    <div className="about_me_image">
                        <img src={ImageMe} alt="" />
                    </div>
                </div>
                <div className="about_content">
                    <div className="about_cards">
                        <div className="about_card">
                            <FaAward className="about_icon" />
                            <h5>Experience</h5>
                            <small>1+ Years Working</small>
                        </div>
                        <div className="about_card">
                            <FiUsers className="about_icon" />
                            <h5>Clients</h5>
                            <small>5+ Worldwide</small>
                        </div>
                        <div className="about_card">
                            <VscFolderLibrary className="about_icon" />
                            <h5>Projects</h5>
                            <small>5+ Completed</small>
                        </div>
                    </div>
                    <p>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        Quam ipsum doloribus, vitae ea eos laborum quos
                        temporibus fugiat nesciunt, placeat, rem quia ipsa!
                        Odio, at?
                    </p>
                    <a href="#contact" className="btn btn-primary">
                        Let's Talk
                    </a>
                </div>
            </div>
        </section>
    );
}

export default About;
