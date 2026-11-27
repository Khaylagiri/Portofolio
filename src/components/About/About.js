import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Particle from "../Particle";
import Github from "./Github";
import Techstack from "./Techstack";
import Aboutcard from "./AboutCard";
import laptopImg from "../../Assets/about.png";
import graduationImg from "../../Assets/wisuda.png";
import Toolstack from "./Toolstack";

function About() {
  return (
    <Container fluid className="about-section">
      <Particle />
      <Container>
        <Row className="education-row">
          <Col md={6} className="education-column">
            <h1 className="project-heading education-heading">
              <strong className="purple">Education</strong>
            </h1>
            <div className="education-list">
              <article className="education-item">
                <span className="education-years">2022–2026</span>
                <h2>Institut Teknologi Nasional (ITENAS) Bandung</h2>
                <p>Bachelor’s Degree in Informatics</p>
                <span className="education-detail">GPA 3.59 / 4.00</span>
              </article>
              <article className="education-item">
                <span className="education-years">2019–2022</span>
                <h2>SMA Negeri 8 Depok</h2>
                <p>Natural Sciences</p>
              </article>
            </div>
          </Col>
          <Col md={6} className="graduation-column">
            <div className="graduation-frame">
              <img
                src={graduationImg}
                alt="Khayla at her graduation"
                className="graduation-photo"
              />
            </div>
          </Col>
        </Row>        <Row style={{ justifyContent: "center", padding: "10px" }}>
          <Col
            md={7}
            style={{
              justifyContent: "center",
              paddingTop: "30px",
              paddingBottom: "50px",
            }}
          >
            <h1 style={{ fontSize: "2.1em", paddingBottom: "20px" }}>
              Know Who <strong className="purple">I Am</strong>
            </h1>
            <Aboutcard />
          </Col>
          <Col
            md={5}
            style={{ paddingTop: "120px", paddingBottom: "50px" }}
            className="about-img"
          >
            <img src={laptopImg} alt="about" className="img-fluid" />
          </Col>
        </Row>
        <h1 className="project-heading">
          Professional <strong className="purple">Skillset </strong>
        </h1>

        <Techstack />

        <h1 className="project-heading">
          <strong className="purple">Tools</strong> I use
        </h1>
        <Toolstack />

        <Github />
      </Container>
    </Container>
  );
}

export default About;
