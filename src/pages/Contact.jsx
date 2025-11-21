import React from "react";
import { FaLocationArrow } from "react-icons/fa";
import { MdOutlineMail } from "react-icons/md";
// import "./ContactSection.css";

const ContactSection = () => {
  return (
    <div className="contact-section" style={{marginTop:"90px"}}>
      <div className="contact-header">
        <h1>Get in Touch</h1>
        <p>
          We’d love to hear from you! Whether you have a question about our
          services, need a demo, or want to discuss how we can help your
          business transform digitally, our team is ready to assist you.
        </p>
      </div>

      <div className="white-divider" />

      <div className="contact-info">
        <div className="contact-block">
          <MdOutlineMail className="contact-icon" />
          <h3>Email</h3>
          <p>Drop us a line at</p>
          <a href="mailto:info@vizionforge.com">info@vizionforge.com</a>
        </div>

        <div className="contact-block">
          <FaLocationArrow className="contact-icon" />
          <h3>Our Location</h3>
          <p>
            WeWork , 78/9, Vaishnavi Signature, Outer Ring Rd, Bellandur,
            Bengaluru, <br />
            Karnataka 560103
          </p>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;
