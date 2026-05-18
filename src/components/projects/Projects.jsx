import React from "react";
import "./projects.css";

import { RiGithubLine, RiExternalLinkLine } from "react-icons/ri";

import HEXASHOP1 from "../../assets/projects/HEXASHOP/Pasted image.png";
import HEXASHOP2 from "../../assets/projects/HEXASHOP/Screenshot from 2026-05-13 08-56-01.png";

import shop1 from "../../assets/projects/shop/Screenshot from 2026-05-14 11-37-21.png";
import shop2 from "../../assets/projects/shop/Screenshot from 2026-05-14 11-37-48.png";

import chet from "../../assets/projects/chat/Screenshot from 2026-05-13 09-01-46.png";
import chet2 from "../../assets/projects/chat/Screenshot from 2026-05-13 09-03-32.png";

function Projects() {
    const projects = [
        {
            id: 1,

            title: "HEXASHOP",

            desc: "Modern e-commerce UI built with responsive layouts, smooth user experience, and clean component architecture.",

            images: [HEXASHOP1, HEXASHOP2],

            github: "https://github.com/AbdulRhmanKaram/Weather",

            tech: ["Next.js", "Tailwind", "Responsive"],
        },

        {
            id: 2,

            title: "E-Commerce Platform",

            desc: "Full-stack shopping platform with authentication, APIs, product management, and optimized database performance.",

            images: [shop1, shop2],

            github: "https://github.com/AbdulRhmanKaram/laravel-ecommerce",

            tech: ["Laravel", "MySQL", "REST API", "Bootstrap"],
        },

        {
            id: 3,

            title: "Real-time Chat App",

            desc: "Real-time messaging system with authentication, live broadcasting, and responsive modern interface.",

            images: [chet, chet2],

            github: "https://github.com/AbdulRhmanKaram/chat-app",

            tech: ["Next.js", "Laravel", "Pusher", "Tailwind"],
        },
    ];

    return (
        <section className="projects-section" id="projects">
            <div className="projects-container">
                {/* HEADER */}

                <div className="projects-header">
                    <div className="projects-badge">
                        <span className="badge-dot"></span>
                        My Projects
                    </div>

                    <h2 className="projects-title">
                        Featured <span className="gradient-text">Work</span>
                    </h2>

                    <p className="projects-description">
                        Some of the projects I built using modern technologies,
                        scalable backend systems, and responsive frontend
                        design.
                    </p>
                </div>

                {/* PROJECTS */}

                <div className="projects-grid">
                    {projects.map((project) => (
                        <div className="project-card" key={project.id}>
                            {/* IMAGES */}

                            <div className="project-images">
                                {project.images.map((img, index) => (
                                    <img
                                        src={img}
                                        alt={project.title}
                                        key={index}
                                    />
                                ))}
                            </div>

                            {/* CONTENT */}

                            <div className="project-content">
                                <div className="project-top">
                                    <h3>{project.title}</h3>

                                    <span className="project-number">
                                        0{project.id}
                                    </span>
                                </div>

                                <p>{project.desc}</p>

                                {/* TECH */}

                                <div className="project-tech">
                                    {project.tech.map((item, index) => (
                                        <span key={index}>{item}</span>
                                    ))}
                                </div>

                                {/* BUTTONS */}

                                <div className="project-buttons">
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        className="project-btn"
                                    >
                                        <RiGithubLine />
                                        GitHub
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Projects;
