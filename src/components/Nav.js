import React from "react";
import { Container, Row, Col, NavDropdown } from "react-bootstrap";
import { FaUser } from "react-icons/fa";
import logo from '../asset/dog.jpg' // ✅ exact file name and extension
import './Nav.css';
import { Link } from 'react-router-dom';
import Log from './log';

const CustomNavbar = () => {
  return (
    <div className="shadow-sm border-bottom bg-white position-fixed top-0 w-100 z-3 py-2 px-3">
      <Container fluid>
        <Row className="align-items-center">
          {/* Left: Logo and Title */}

                   <Col xs="auto" className="d-flex align-items-center gap-2 mt-3 mt-md-0">
           
            <a href="#" className="nav-link d-flex align-items-center text-dark">
             
            <Col xs="auto" className="d-flex align-items-center gap-2 mt-3 mt-md-0 ">
  <FaUser className="me-2 text-success" />
  {/* <Log triggerText="Log/Register" /> */}
</Col>
            
            </a>
          </Col>

          <Col xs="auto" className="d-flex align-items-center gap-2">
            <img src={logo} alt="Logo" height="50" />
            <div>
              <div className="fw-bold fs-4 text-success mb-0">Pet<span className="text-dark">Rehomer</span></div>
              <div className="fs-6 fw-normal text-muted" style={{ marginTop: "-6px" }}>
                Responsible Rehoming
              </div>
            </div>
          </Col>

          {/* Center Navigation */}
          <Col className="text-center d-flex justify-content-center flex-wrap gap-4 mt-3 mt-md-0">
            <a href="/" className="nav-link fw-bold text-success">Home</a>
             <Link to="/Find" className="nav-link fw-bold text-success">Find a Pet </Link>
            <Link to ="/Pet" className="nav-link fw-bold text-success">List a Pet</Link>

            <NavDropdown title="Adopters" id="adopters-dropdown" className="nav-link fw-bold text-success">
              <NavDropdown.Item href="#">Are you ready to adopt a pet?</NavDropdown.Item>
              <NavDropdown.Item href="#">How it works - Adopters</NavDropdown.Item>
              <NavDropdown.Item href="#">Adopters Guidelines</NavDropdown.Item>
              <NavDropdown.Item href="#">Adopters FAQs</NavDropdown.Item>
              <NavDropdown.Item href="#">Testimonials from Adopters</NavDropdown.Item>
              <NavDropdown.Item href="#">Tips for Adopters</NavDropdown.Item>

            </NavDropdown>

            <NavDropdown title="Rehomers" id="rehomers-dropdown " className="nav-link fw-bold text-success">
              <NavDropdown.Item href="#">How it works - Rehomers</NavDropdown.Item>
              <NavDropdown.Item href="#">Giving Up a Dog</NavDropdown.Item>
              <NavDropdown.Item href="#">Giving Up a Cat</NavDropdown.Item>
              <NavDropdown.Item href="#">Testimonials from Rehomers</NavDropdown.Item>
              <NavDropdown.Item href="#">Rehomer FAQs</NavDropdown.Item>
              <NavDropdown.Item href="#">Giving Up a Rabbit</NavDropdown.Item>
              <NavDropdown.Item href="#">Tips for Rehomers</NavDropdown.Item>


            </NavDropdown>

            <NavDropdown title="Help And Advise" id="help and advise-dropdown " className="nav-link fw-bold text-success">
              <NavDropdown.Item href="#">Pet Care Information</NavDropdown.Item>
              <NavDropdown.Item href="#">Contact Us</NavDropdown.Item>
              <NavDropdown.Item href="#">Frequently Asked Questions</NavDropdown.Item>
              
            </NavDropdown>
          </Col>

          {/* Right: Login/Register */}
          <Col xs="auto" className="d-flex align-items-center gap-2 mt-3 mt-md-0">
           
            <a href="#" className="nav-link d-flex align-items-center text-dark">
             
            <Col xs="auto" className="d-flex align-items-center gap-2 mt-3 mt-md-0 ">
  <FaUser className="me-2 text-success" />
  <Log triggerText="Log/Register" />
</Col>
            
            </a>
          </Col>
        </Row>

        {/* Secondary Links */}
        <Row className="justify-content-center mt-2">
          <div className="d-flex justify-content-center flex-wrap gap-4">
            <Link to="/Aboutus" className="nav-link fw-bold text-success">About Us</Link>
            <a href="Nature" className="nav-link fw-bold text-success">Donate to Neuter</a>
            <a href="Vole" className="nav-link fw-bold text-success">Volunteer</a>
          </div>
        </Row>
      </Container>
    </div>
  );
};

export default CustomNavbar;
