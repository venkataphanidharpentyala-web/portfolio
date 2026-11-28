import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Connect</h4>
            <p>
              <a
                href="https://www.linkedin.com/in/venkataphanidhar-pentyala-044313296/"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
              >
                LinkedIn — venkataphanidhar-pentyala
              </a>
            </p>
            <p>
              <a href="mailto:venkataphanidhar.pentyala@gmail.com" data-cursor="disable">
                Email — venkataphanidhar.pentyala@gmail.com
              </a>
            </p>
            <p>Phone — 9381021694</p>
            <h4>Education</h4>
            <p>
              B.Tech Computer Science, SRM Institute of Science and Technology — 2023–Present
            </p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://www.linkedin.com/in/venkataphanidhar-pentyala-044313296/"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              LinkedIn <MdArrowOutward />
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Resume <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Venkata Phanidhar</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
