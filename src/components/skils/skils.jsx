import "./skils.css";

import CSS from "../../assets/Laug/css3.svg";
import HTML from "../../assets/Laug/html.png";
import PHP from "../../assets/Laug/php.png";
import JS from "../../assets/Laug/javascript.svg";
import SQL from "../../assets/Laug/sql.png";

import Laravel from "../../assets/Frameworks/laravel.png";
import NEXT from "../../assets/Frameworks/next.png";
import REACT from "../../assets/Frameworks/react.svg";

import Bootstrap from "../../assets/State&Styling/image copy.png";
import Tailwind from "../../assets/State&Styling/tailwindcss.svg";

import Github from "../../assets/Tools/githup.png";
import Postman from "../../assets/Tools/postman.png";
import VsCode from "../../assets/Tools/vscode.png";

function Skills() {
    const FrontendSkils = [
        { id: 1, image: HTML, content: "HTML5" },
        { id: 2, image: CSS, content: "CSS3" },
        { id: 3, image: JS, content: "JavaScript" },
        { id: 4, image: REACT, content: "React.js" },
        { id: 5, image: NEXT, content: "Next.js" },
    ];

    const BackendSkils = [
        { id: 1, image: PHP, content: "PHP" },
        { id: 2, image: SQL, content: "MySQL" },
        { id: 3, image: Laravel, content: "Laravel" },
    ];

    const StylingSkils = [
        { id: 1, image: Tailwind, content: "Tailwind CSS" },
        { id: 2, image: Bootstrap, content: "Bootstrap" },
    ];

    const Tools = [
        { id: 1, image: Github, content: "GitHub" },
        { id: 2, image: Postman, content: "Postman" },
        { id: 3, image: VsCode, content: "VS Code" },
    ];

    const SkillSection = ({ title, icon, skills }) => (
        <div className="skills-group">
            <div className="skills-header">
                <div className="skills-icon-box">
                    <span className="skills-icon">{icon}</span>
                </div>

                <div>
                    <h3>{title}</h3>
                    <span className="skills-subtitle">
                        {skills.length} Technologies
                    </span>
                </div>
            </div>

            <div className="skills-grid">
                {skills.map((skill) => (
                    <div className="skill-card" key={skill.id}>
                        <div className="skill-icon">
                            <img src={skill.image} alt={skill.content} />
                        </div>

                        <span className="skill-name">{skill.content}</span>
                    </div>
                ))}
            </div>
        </div>
    );

    return (
        <section className="skills-section" id="skills">
            <div className="section-container">
                {/* HEADER */}

                <div className="section-header">
                    <div className="section-badge">
                        <span className="badge-dot"></span>
                        My Expertise
                    </div>

                    <h2 className="section-title">
                        Technical <span className="gradient-text">Skills</span>
                    </h2>

                    <p className="section-description">
                        Technologies, frameworks, and tools I use to build
                        scalable, responsive, and high-performance web
                        applications.
                    </p>
                </div>

                {/* SKILLS */}

                <div className="skills-container">
                    <SkillSection
                        title="Frontend Development"
                        icon="🎨"
                        skills={FrontendSkils}
                    />

                    <SkillSection
                        title="Backend Development"
                        icon="⚙️"
                        skills={BackendSkils}
                    />

                    <SkillSection
                        title="Styling & UI"
                        icon="✨"
                        skills={StylingSkils}
                    />

                    <SkillSection
                        title="Development Tools"
                        icon="🛠️"
                        skills={Tools}
                    />
                </div>
            </div>
        </section>
    );
}

export default Skills;
