import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import certificateImage from "../../Assets/Sertif.png";

const activities = [
  {
    category: "Research · Final Project",
    title: "Human Height Measurement with Computer Vision",
    period: "2026",
    description:
      "Developing an Android application that estimates a person’s height from an image using perspective correction and pose estimation.",
    featured: true,
  },
  {
    category: "Community Service",
    title: "Counseling Application",
    period: "January – June 2026",
    description:
      "Contributed to a digital counseling application designed to support accessible community consultation services.",
  },
  {
    category: "Community Service · HMIF",
    title: "Smart TPS",
    period: "2025 – 2026",
    description:
      "Supported administration, coordination, and documentation for the Smart TPS community project.",
  },
  {
    category: "Community Service · HMIF",
    title: "Community Program Administration",
    description:
      "Managed activity finances, recorded income and expenses, and prepared accountability reports.",
  },
  {
    category: "National IT Competition",
    title: "IDEAFest 3 · Food Waste Platform",
    period: "2025",
    description:
      "Contributed to a digital platform concept featuring food management education, waste reporting, and reduction campaigns.",
  },
  {
    category: "National UI/UX Competition",
    title: "Cipta Nusantara Festival",
    period: "2025 · Bronze Medal",
    description:
      "Helped design a culturally themed educational application and presented the team’s UI/UX concept to the jury.",
  },
  {
    category: "National IT Competition",
    title: "HOLOGY 7.0 · Pocket Plan",
    period: "2024 · Bronze Medal",
    description:
      "Designed an intuitive application concept, prepared user flows and prototypes, and presented the UX rationale.",
  },
];

const certificateList = [
  "Android Kotlin Course Achievement — Haltev · November 2025",
  "Training Public Speaking — Future Entrepreneur Summit Bandung · 2023",
  "TOEFL Academy Proficiency Test",
  "Futurepreneur Selection Program Participant — FEST Goworld Asia · 2023",
  "Flutter x Firebase Workshop — Dunia Coding · October 2024",
  "Database Programming Laboratory Assistant Recognition · October 2024–January 2025",
  "P2M Community Service Committee Treasurer · September 2024",
  "Entrepreneurship Training Participant — Future Entrepreneur Summit · 2023",
  "Bronze Medal — National IT Competition, STMIK PPKIA Pradnya Paramita · July 2025",
  "Bronze Medal — Cipta Nusantara Festival · 2025",
  "Public Relations Staff — HMIF",
  "Digital Image Processing Laboratory Assistant Appreciation · March–June 2025",
  "Third Place, Education and Science Subtheme — Cipta Nusantara Festival · 2025",
  "Internship Certificate — PT Kereta Api Indonesia · March–June 2025",
  "PMB 2023 Committee, Event Division — ITENAS · September 2023",
  "Public Relations and Licensing Committee — ITENAS Graduation Event · October 2023",
  "Data Science Course Completion — BISA AI · October 2026",
  "HCIA-AI v3.5 Course Completion — Huawei Talent Online · August 2024",
  "P2M Community Service Committee Secretary, TPS Development · May 2025",
  "Academic Achievement Recognition — ITENAS · 2024",
  "Basic Python Course Completion — BISA AI · October 2026",
  "Future Entrepreneur Summit Participant — Bandung · 2023",
  "Huawei ICT Competition 2024–2025 National Final, Computing Track · December 2024",
];
function Achievements() {
  return (
    <Container fluid className="achievements-page">
      <Container className="achievements-container">
        <header className="achievements-hero">
          <p className="achievements-eyebrow">SELECTED WORK & RECOGNITION</p>
          <h1>Achievements</h1>
          <p>
            Research, community initiatives, competitions, and learning experiences that have shaped my journey.
          </p>
        </header>

        <section className="achievement-section">
          <div className="achievement-section-heading">
            <div>
              <p className="achievements-eyebrow">WHAT I HAVE CONTRIBUTED TO</p>
              <h2>Activities, Research <span>&amp; Competitions</span></h2>
            </div>
            <span className="achievement-count">{activities.length} highlights</span>
          </div>
          <Row className="achievement-grid">
            {activities.map((item, index) => (
              <Col md={6} xl={item.featured ? 12 : 6} key={item.title}>
                <article className={`achievement-card${item.featured ? " achievement-card-featured" : ""}`}>
                  <div className="achievement-card-topline">
                    <span className="achievement-category">{item.category}</span>
                    <span className="achievement-index">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <h3>{item.title}</h3>
                  {item.period && <p className="achievement-period">{item.period}</p>}
                  <p className="achievement-description">{item.description}</p>
                </article>
              </Col>
            ))}
          </Row>
        </section>

        <section className="achievement-section certificate-section">
          <div className="achievement-section-heading">
            <div>
              <p className="achievements-eyebrow">CONTINUOUS LEARNING</p>
              <h2>Certificates <span>&amp; Training</span></h2>
            </div>
            <span className="achievement-count">Certificate collection</span>
          </div>
          <a
            className="certificate-gallery-link"
            href={certificateImage}
            target="_blank"
            rel="noreferrer"
            aria-label="Open the certificate collection in full size"
          >
            <img
              src={certificateImage}
              alt="Collection of Khayla Giri Fitriani’s certificates and awards"
              className="certificate-gallery-image"
            />
            <span className="certificate-gallery-caption">Click to view the full-size collection ↗</span>
          </a>
          <div className="certificate-list-section">
            <div className="certificate-list-heading">
              <div>
                <p className="achievements-eyebrow">FULL RECORD</p>
                <h3>Certificate List</h3>
              </div>
              <span>{certificateList.length} certificates &amp; awards</span>
            </div>
            <ol className="certificate-list">
              {certificateList.map((certificate) => (
                <li key={certificate}>{certificate}</li>
              ))}
            </ol>
          </div>
        </section>
      </Container>
    </Container>
  );
}

export default Achievements;