import React from "react";
import { Container, Row, Col } from "react-bootstrap";

import enclaveLogo from "../../Assets/logos/enclave.svg";
import labAssistantLogo from "../../Assets/logos/labasistant.png";
import kaiLogo from "../../Assets/logos/kai.png";
import profilePhoto from "../../Assets/HMIF.png";

const experiences = [
  {
    company: "Enclave Collaboration Global",
    role: "Full-Stack Developer & UI/UX Designer",
    period: "September 2024 – February 2025",
    description:
      "Developed web applications and designed user experiences for startup projects.",
    icon: enclaveLogo,
  },
  {
    company: "Database Programming Laboratory, ITENAS",
    role: "Laboratory Assistant",
    period: "September 2024 – January 2025",
    description:
      "Guided students in database programming and the use of Delphi 7, MySQL, and HeidiSQL.",
    icon: labAssistantLogo,
  },
  {
    company: "PT Kereta Api Indonesia",
    role: "Full-Stack Developer Intern",
    period: "March 2025 – June 2025",
    description:
      "Developed a web-based visitor management system to support visitor registration and check-in/check-out workflows.",
    icon: kaiLogo,
  },
  {
    company: "Digital Image Processing Laboratory, ITENAS",
    role: "Laboratory Assistant",
    period: "March 2025 – July 2025",
    description:
      "Supported Python-based image processing sessions and helped students apply image processing concepts in practical work.",
    icon: labAssistantLogo,
  },
];

const organizationExperiences = [
  {
    organization: "Women In Tech",
    role: "Member",
    period: "2024 – 2026",
    details: [
      "Participated in technology competitions and collaborative project development.",
      "Built technology knowledge and skills through community activities.",
    ],
  },
  {
    organization: "Informatics Student Association (HMIF)",
    role: "Technology Development Team",
    period: "2025 – 2026",
    details: [
      "Maintained and managed the association website.",
      "Helped organize programming workshops and contributed to the Smart TPS community project.",
    ],
  },
  {
    organization: "Informatics Student Association (HMIF)",
    role: "Public Relations Team",
    period: "2024 – 2025",
    details: [
      "Supported internal communications and shared organizational updates with members.",
    ],
  },
  {
    organization: "Informatics Student Association (HMIF)",
    role: "Visual Design Team",
    period: "2023 – 2024",
    details: [
      "Designed social media posts and posters for national and religious observances.",
      "Supported visual communication for association activities.",
    ],
  },
];

function Experience() {
  return (
    <Container fluid className="experience-page">
      <Container className="experience-timeline-container">
        <p className="experience-eyebrow">MY JOURNEY</p>
        <h1 className="experience-title">Professional Experience</h1>
        <p className="experience-intro">
          Roles and projects where I have developed my skills and contributed to real work.
        </p>

        <div className="timeline">
          {experiences.map((exp, idx) => (
            <div className="timeline-item" key={`${exp.company}-${idx}`}>
              <div className="timeline-icon">
                <img
                  src={exp.icon}
                  alt={`${exp.company} logo`}
                  className="timeline-logo"
                />
              </div>
              <div className="timeline-content">
                <div className="timeline-header-clean">
                  <h3 className="company">{exp.company}</h3>
                  <span className="period">{exp.period}</span>
                </div>
                <span className="role">{exp.role}</span>
                <p className="description">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>

        <section className="organization-section">
          <p className="experience-eyebrow">COMMUNITY & LEADERSHIP</p>
          <h2 className="experience-title organization-title">Organizational Experience</h2>
          <p className="experience-intro">
            Collaborating with student and technology communities through service, communication, and design.
          </p>

          <Row className="organization-layout">
            <Col lg={8}>
              <div className="organization-timeline">
                {organizationExperiences.map((item, idx) => (
                  <article className="organization-item" key={`${item.organization}-${item.role}`}>
                    <div className="organization-number">{idx + 1}</div>
                    <div className="organization-card">
                      <div className="organization-card-header">
                        <div>
                          <h3>{item.organization}</h3>
                          <p className="organization-role">{item.role}</p>
                        </div>
                        <span className="organization-period">{item.period}</span>
                      </div>
                      <ul>
                        {item.details.map((detail) => (
                          <li key={detail}>{detail}</li>
                        ))}
                      </ul>
                    </div>
                  </article>
                ))}
              </div>
            </Col>
            <Col lg={4} className="organization-profile-column">
              <div className="organization-profile-card">
                <img src={profilePhoto} alt="Khayla Giri Fitriani wearing her HMIF uniform" />
                <p className="organization-profile-quote">
                  Growing through collaboration, service, and shared ideas.
                </p>
                <span>Community involvement</span>
              </div>
            </Col>
          </Row>
        </section>
      </Container>
    </Container>
  );
}

export default Experience;