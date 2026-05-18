import "./contact.css";
import { MdOutlineEmail } from "react-icons/md";
import { RiPhoneLine } from "react-icons/ri";
import { BsWhatsapp } from "react-icons/bs";

import React, { useRef } from "react";
import emailjs from "@emailjs/browser";

function Contact() {
    const ContactData = [
        {
            id: 1,
            icon: <MdOutlineEmail />,
            title: "Email",
            info: "abdo.karam.dev@gmail.com",
            link: "mailto:abdo.karam.dev@gmail.com",
        },
        {
            id: 2,
            icon: <RiPhoneLine />,
            title: "Phone",
            info: "+20 12 7960 8600",
            link: "tel:+201279608600",
        },
        {
            id: 3,
            icon: <BsWhatsapp />,
            title: "Whatsapp",
            info: "01279608600",
            link: "https://api.whatsapp.com/send?phone=201279608600",
        },
    ];

    const form = useRef();

    const sendEmail = (e) => {
        e.preventDefault();

        emailjs.sendForm(
            "service_8hlkcip",
            "template_k9r1oyq",
            form.current,
            "lCjsgmu1kGzah2NxN",
        );
        e.target.reset();
    };

    return (
        <section className="section" id="section">
            <div className="top_section">
                <h5>Get In Touch</h5>
                <h2>Contact Me</h2>
            </div>
            {/*  */}
            <div className="container contact_container">
                <div className="contact_options">
                    {ContactData.map(({ id, icon, title, info, link }) => (
                        <article className="contact_option" key={id}>
                            <div className="contact_icon">{icon}</div>

                            <h4>{title}</h4>

                            <h5>{info}</h5>

                            <a href={link} target="_blank">
                                {title === "Phone" ? "Call Me" : "Send Message"}
                            </a>
                        </article>
                    ))}
                </div>

                <form
                    className="contact_form"
                    method="post"
                    onSubmit={sendEmail}
                    ref={form}
                >
                    <input type="text" placeholder="Full Name" name="name" />

                    <input type="email" placeholder="Your Email" name="email" />

                    <textarea
                        rows="7"
                        placeholder="Your Message"
                        name="message"
                    ></textarea>

                    <button className="contact_btn">Send Message</button>
                </form>
            </div>
        </section>
    );
}

export default Contact;
