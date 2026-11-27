import React from "react";
import Card from "react-bootstrap/Card";

function AboutCard() {
  return (
    <Card className="quote-card-view about-summary-card">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Through internships, laboratory assistant roles, and collaborative projects, I have
            gained experience contributing to practical digital solutions. I bring an analytical
            approach to problem-solving, a collaborative mindset, and a commitment to creating
            reliable, user-friendly applications. The skills and tools below reflect the
            capabilities I have developed and use in my work.
          </p>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;