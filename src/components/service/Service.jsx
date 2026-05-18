import React from "react";
import "./service.css";

import {
    RiCodeSSlashLine,
    RiLayout4Line,
    RiDatabase2Line,
    RiFlashlightLine,
    RiSecurePaymentLine,
    RiChat3Line,
} from "react-icons/ri";

function Service() {
    const services = [
        {
            id: 1,
            icon: <RiCodeSSlashLine />,
            title: "Full Stack Development",
            desc: "Building scalable full-stack web applications using Laravel, React, and Next.js with clean architecture and modern technologies.",
        },

        {
            id: 2,
            icon: <RiLayout4Line />,
            title: "Frontend Development",
            desc: "Creating responsive and high-performance interfaces with React.js, Next.js, Tailwind CSS, and modern UI practices.",
        },

        {
            id: 3,
            icon: <RiDatabase2Line />,
            title: "Backend & APIs",
            desc: "Developing secure RESTful APIs, authentication systems, database optimization, and third-party integrations.",
        },

        {
            id: 4,
            icon: <RiFlashlightLine />,
            title: "Performance Optimization",
            desc: "Improving application speed, SEO, scalability, and database performance for production-ready systems.",
        },

        {
            id: 5,
            icon: <RiSecurePaymentLine />,
            title: "Authentication & Payments",
            desc: "Implementing secure authentication systems and integrating payment gateways like Paymob securely.",
        },

        {
            id: 6,
            icon: <RiChat3Line />,
            title: "Real-time Applications",
            desc: "Building real-time systems including chat applications, notifications, and event broadcasting.",
        },
    ];

    return (
        <section className="services-section" id="services">
            <div className="services-container">
                {/* HEADER */}

                <div className="services-header">
                    <div className="services-badge">
                        <span className="badge-dot"></span>
                        My Expertise
                    </div>

                    <h2 className="services-title">
                        Services I{" "}
                        <span className="gradient-text">Provide</span>
                    </h2>

                    <p className="services-description">
                        Full-stack development services focused on building
                        scalable, high-performance, and user-centered web
                        applications.
                    </p>
                </div>

                {/* GRID */}

                <div className="services-grid">
                    {services.map((service) => (
                        <div className="service-card" key={service.id}>
                            <div className="service-top">
                                <div className="service-icon">
                                    {service.icon}
                                </div>

                                <span className="service-number">
                                    0{service.id}
                                </span>
                            </div>

                            <h3>{service.title}</h3>

                            <p>{service.desc}</p>

                            <div className="service-line"></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Service;
