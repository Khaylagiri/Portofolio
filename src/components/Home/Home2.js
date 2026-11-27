import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/foto.png";
import Tilt from "react-parallax-tilt";
import {
  AiFillGithub,
  AiFillInstagram,
} from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>
            <p className="home-about-body">
              I am a fresh Informatics graduate from Institut Teknologi Nasional (ITENAS) Bandung with 
              a strong interest in Software Development, Artificial Intelligence, and UI/UX Design.
              <br />
              <br />
              I have experience in developing web and mobile applications, working with technologies such as 
              <i>
                <b className="purple"> HTML, CSS, JavaScript, TypeScript, PHP, Python, Kotlin, Dart, Laravel, Flutter, Node.js, SQLite and MySQL. </b>
              </i>
              <br />
              <br />
              I enjoy turning ideas into practical digital solutions, from building full-stack web applications and mobile apps to exploring&nbsp;
              <i>
                <b className="purple">Computer Vision and AI projects</b>
              </i>
              , I also have an interest in creating intuitive and user-friendly interfaces through&nbsp;
              <i>
                <b className="purple">UI/UX design and prototyping.</b>
              </i>
              <br />
              <br />
              I am always excited to learn new technologies, solve problems, collaborate with others, and create digital products that are&nbsp;
              <b className="purple">functional, efficient, and easy to use.</b>
            </p>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="avatar" />
            </Tilt>
          </Col>
        </Row>
        <Row>
          <Col md={12} className="home-about-social">
            <h1>FIND ME ON</h1>
            <p>
              Feel free to <span className="purple">connect </span>with me
            </p>
            <ul className="home-about-social-links">
              <li className="social-icons">
                <a
                  href="https://github.com/khaylagiri"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <AiFillGithub />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.linkedin.com/in/khaylagiri/"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <FaLinkedinIn />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.instagram.com/ftrnkhylaa_"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                >
                  <AiFillInstagram />
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
