import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import Particle from "../Particle";
import heightMeasurement from "../../Assets/Projects/tinggibadan.png";
import cleanpro from "../../Assets/Projects/cleanpro.png";
import foodRescue from "../../Assets/Projects/food.png";
import visitorManagement from "../../Assets/Projects/visitor.png";
import enclaveDashboard from "../../Assets/Projects/enclave.png";
import steamcraft from "../../Assets/Projects/STEAMCRAFT.png";
import invst from "../../Assets/Projects/invst.png";
import financeManager from "../../Assets/Projects/finance.png";
import rcMonitoring from "../../Assets/Projects/RC.png";
import vehicleClassification from "../../Assets/Projects/kendaraan.png";
import cnnClassification from "../../Assets/Projects/masker.png";
import beefFreshness from "../../Assets/Projects/daging.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="mb-4">
            <Card className="bg-dark text-white h-100">
              <Card.Img
                variant="top"
                src={heightMeasurement}
                alt="Android app for computer vision based height measurement"
                style={{
                  height: '250px',
                  objectFit: 'contain',
                  backgroundColor: '#f1f3f8',
                  padding: '8px',
                }}
              />
              <Card.Body className="d-flex flex-column">
                <Card.Title>Human Height Measurement with Computer Vision</Card.Title>
                <Card.Text>
                  An Android application that estimates a person’s height from an image using perspective correction and pose estimation. In tests across 75 images of 15 subjects, perspective and scale correction reduced mean absolute error from 31.92 cm to 4.31 cm.
                </Card.Text>
                <Card.Text className="text-info">
                  Kotlin · Android · Computer Vision · Pose Estimation
                </Card.Text>
                <Button
                  className="mt-auto align-self-start"
                  variant="primary"
                  href="https://github.com/khaylagiri/Height_Measurement.git"
                  target="_blank"
                  rel="noreferrer"
                >
                  View on GitHub
                </Button>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4} className="mb-4">
            <Card className="bg-dark text-white h-100">
              <Card.Img
                variant="top"
                src={cleanpro}
                alt="CleanPro service booking and payment dashboard"
                style={{ height: "250px", objectFit: "cover" }}
              />
              <Card.Body className="d-flex flex-column">
                <Card.Title>CleanPro Service Booking &amp; Payments</Card.Title>
                <Card.Text>
                  A web application for booking CleanPro services and processing online payments through Midtrans. It includes transaction records, payment status tracking, and an administrative dashboard.
                </Card.Text>
                <Card.Text className="text-info">
                  React · Node.js · MySQL · Midtrans Payment Gateway
                </Card.Text>
                <Button
                  className="mt-auto align-self-start"
                  variant="primary"
                  href="https://github.com/khaylagiri/cleanpro-dashboard"
                  target="_blank"
                  rel="noreferrer"
                >
                  View on GitHub
                </Button>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4} className="mb-4">
            <Card className="bg-dark text-white h-100">
              <Card.Img
                variant="top"
                src={foodRescue}
                alt="Food Rescue web platform for sharing surplus food"
                style={{ height: "250px", objectFit: "cover" }}
              />
              <Card.Body className="d-flex flex-column">
                <Card.Title>Food Rescue</Card.Title>
                <Card.Text>
                  A social-impact web platform designed to reduce food waste by connecting food providers with potential recipients. It supports surplus food sharing, helps streamline distribution, and encourages more sustainable use of food.
                </Card.Text>
                <Card.Text className="text-info">
                  Laravel · PHP · MySQL · Social Impact
                </Card.Text>
                <Button
                  className="mt-auto align-self-start"
                  variant="primary"
                  href="https://github.com/khaylagiri/FoodRescue"
                  target="_blank"
                  rel="noreferrer"
                >
                  View on GitHub
                </Button>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4} className="mb-4">
            <Card className="bg-dark text-white h-100">
              <Card.Img
                variant="top"
                src={visitorManagement}
                alt="Visitor Management System dashboard for PT Kereta Api Indonesia"
                style={{ height: "250px", objectFit: "cover" }}
              />
              <Card.Body className="d-flex flex-column">
                <Card.Title>Visitor Management System · PT KAI</Card.Title>
                <Card.Text>
                  A web-based system developed during an internship to digitize visitor registration and administration. It supports check-in/check-out, access control, notifications, visit history, search, filtering, and report export.
                </Card.Text>
                <Card.Text className="text-info mt-auto">
                  Laravel · PHP · MySQL
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4} className="mb-4">
            <Card className="bg-dark text-white h-100">
              <Card.Img
                variant="top"
                src={enclaveDashboard}
                alt="Enclave information services dashboard and website designs"
                style={{ height: "250px", objectFit: "cover" }}
              />
              <Card.Body className="d-flex flex-column">
                <Card.Title>Information Services Dashboard · Enclave</Card.Title>
                <Card.Text>
                  Designed and developed a web-based information dashboard, from UI/UX planning and page layout through implementation and deployment. The site presents company services and provides a contact form for inquiries and service requests.
                </Card.Text>
                <Card.Text className="text-info mt-auto">
                  UI/UX Design · Laravel · PHP · MySQL
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4} className="mb-4">
            <Card className="bg-dark text-white h-100">
              <Card.Img
                variant="top"
                src={steamcraft}
                alt="STEAMCraft educational app UI/UX prototype"
                style={{ height: "250px", objectFit: "contain", backgroundColor: "#11131a" }}
              />
              <Card.Body className="d-flex flex-column">
                <Card.Title>STEAMCraft</Card.Title>
                <Card.Text>
                  A UI/UX design project for an educational app that combines cultural content with science, technology, engineering, and mathematics. Created user flows, wireframes, and an interactive high-fidelity prototype focused on clear navigation and an engaging learning experience.
                </Card.Text>
                <Card.Text className="text-info mt-auto">
                  Figma · UI/UX Design · Wireframing · Prototyping
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>          <Col md={4} className="mb-4">
            <Card className="bg-dark text-white h-100">
              <Card.Img
                variant="top"
                src={invst}
                alt="Invst.id investment information website"
                style={{ height: "250px", objectFit: "cover" }}
              />
              <Card.Body className="d-flex flex-column">
                <Card.Title>Invst.id</Card.Title>
                <Card.Text>
                  An investment information website developed with WordPress, supported by a Laravel CMS for content management. The project also involved UI/UX design in Figma, a database-connected feedback form, testing, and deployment.
                </Card.Text>
                <Card.Text className="text-info">
                  WordPress · Laravel · Figma · MySQL · Deployment
                </Card.Text>
                <Button
                  className="mt-auto align-self-start"
                  variant="primary"
                  href="https://invst.id/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Visit Website
                </Button>
              </Card.Body>
            </Card>
          </Col>          <Col md={4} className="mb-4">
            <Card className="bg-dark text-white h-100">
              <Card.Img
                variant="top"
                src={financeManager}
                alt="Finance Manager mobile application screens"
                style={{ height: "250px", objectFit: "contain", backgroundColor: "#5268fa" }}
              />
              <Card.Body className="d-flex flex-column">
                <Card.Title>Finance Manager</Card.Title>
                <Card.Text>
                  A mobile app for managing personal finances digitally. It helps users record income and expenses, organize transactions, and monitor their financial activity through a structured interface.
                </Card.Text>
                <Card.Text className="text-info">
                  Flutter · Dart · Firebase · REST API · MySQL
                </Card.Text>
                <Button
                  className="mt-auto align-self-start"
                  variant="primary"
                  href="https://github.com/khaylagiri/finance-manager"
                  target="_blank"
                  rel="noreferrer"
                >
                  View on GitHub
                </Button>
              </Card.Body>
            </Card>
          </Col>          <Col md={4} className="mb-4">
            <Card className="bg-dark text-white h-100">
              <Card.Img
                variant="top"
                src={rcMonitoring}
                alt="Mobile Remote Control mining monitoring application screens"
                style={{ height: "250px", objectFit: "cover" }}
              />
              <Card.Body className="d-flex flex-column">
                <Card.Title>Mobile Monitoring RC</Card.Title>
                <Card.Text>
                  A mobile application for monitoring Remote Control (RC) activities in a mining environment. It provides mobile access to monitoring information through a practical interface designed to make project data easier to view.
                </Card.Text>
                <Card.Text className="text-info">
                  Flutter · Dart · REST API · Mobile Monitoring
                </Card.Text>
                <Button
                  className="mt-auto align-self-start"
                  variant="primary"
                  href="https://github.com/khaylagiri/Aplikasi-Mobile-Monitoring-RC"
                  target="_blank"
                  rel="noreferrer"
                >
                  View on GitHub
                </Button>
              </Card.Body>
            </Card>
          </Col>          <Col md={4} className="mb-4">
            <Card className="bg-dark text-white h-100">
              <Card.Img
                variant="top"
                src={vehicleClassification}
                alt="CNN vehicle image classification results and evaluation"
                style={{ height: "250px", objectFit: "cover" }}
              />
              <Card.Body className="d-flex flex-column">
                <Card.Title>Vehicle Image Classification with CNN</Card.Title>
                <Card.Text>
                  A computer vision project that uses a Convolutional Neural Network to classify images as vehicles or non-vehicles. The model achieved 97% test accuracy and was evaluated using a classification report and confusion matrix.
                </Card.Text>
                <Card.Text className="text-info">
                  Python · TensorFlow · Keras · CNN · Image Processing
                </Card.Text>
                <Button
                  className="mt-auto align-self-start"
                  variant="primary"
                  href="https://github.com/khaylagiri/Klasifikasi-Citra-Kendaraan-Menggunakan-Convolutional-Neural-Network-"
                  target="_blank"
                  rel="noreferrer"
                >
                  View on GitHub
                </Button>
              </Card.Body>
            </Card>
          </Col>          <Col md={4} className="mb-4">
            <Card className="bg-dark text-white h-100">
              <Card.Img
                variant="top"
                src={cnnClassification}
                alt="CNN image classification model predictions"
                style={{ height: "250px", objectFit: "cover" }}
              />
              <Card.Body className="d-flex flex-column">
                <Card.Title>Image Classification with CNN</Card.Title>
                <Card.Text>
                  A binary image classification project using a Convolutional Neural Network to learn visual patterns and classify images automatically. The model achieved 88.46% test accuracy and was evaluated using a confusion matrix.
                </Card.Text>
                <Card.Text className="text-info">
                  Python · TensorFlow · Keras · NumPy · Matplotlib · Seaborn · scikit-learn
                </Card.Text>
                <Button
                  className="mt-auto align-self-start"
                  variant="primary"
                  href="https://github.com/khaylagiri/Klasifikasi-Citra-dengan-CNN"
                  target="_blank"
                  rel="noreferrer"
                >
                  View on GitHub
                </Button>
              </Card.Body>
            </Card>
          </Col>          <Col md={4} className="mb-4">
            <Card className="bg-dark text-white h-100">
              <Card.Img
                variant="top"
                src={beefFreshness}
                alt="Digital image processing interface for beef freshness identification"
                style={{ height: "250px", objectFit: "cover" }}
              />
              <Card.Body className="d-flex flex-column">
                <Card.Title>Beef Freshness Identification with Color Features</Card.Title>
                <Card.Text>
                  An image processing project that explores color feature extraction to identify beef freshness levels. The system analyzes visual color characteristics in digital images to help distinguish freshness conditions.
                </Card.Text>
                <Card.Text className="text-info mt-auto">
                  Digital Image Processing · Color Feature Extraction
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
