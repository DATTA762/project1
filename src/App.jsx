

import React from 'react';

import 'bootstrap/dist/css/bootstrap.min.css';

import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Navigate,
  useNavigate
} from 'react-router-dom';

import {
  Navbar,
  Nav,
  Container,
  Image,
  Button
} from 'react-bootstrap';

import Home from './Home';
import Login from './Login';
import About from './About';
import Contact from './Contact';
import Services from './Services';

import imag from '../images/imag.jpeg';

function MainLayout() {

  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear login session
    localStorage.removeItem('isLoggedIn');

    // Navigate to Login page
    navigate('/', { replace: true });
  };

  return (
    <div>

      <Navbar
        bg="success"
        variant="dark"
        expand="lg"
        sticky="top"
        className="shadow py-3"
      >

        <Container fluid>

          <Navbar.Brand
            as={Link}
            to="/home"
            className="text-warning fw-bold fs-3"
          >
            My Website
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="main-navbar" />

          <Navbar.Collapse id="main-navbar">

            <Nav className="mx-auto gap-lg-4">

              <Nav.Link as={Link} to="/home">
                Home
              </Nav.Link>

              <Nav.Link as={Link} to="/about">
                About
              </Nav.Link>

              <Nav.Link as={Link} to="/service">
                Services
              </Nav.Link>

              <Nav.Link as={Link} to="/contact">
                Contact
              </Nav.Link>

            </Nav>

            {/* Logout Button */}
            <Button
              variant="warning"
              className="fw-bold px-4"
              onClick={handleLogout}
            >
              Logout
            </Button>

          </Navbar.Collapse>

        </Container>

      </Navbar>

      {/* Page Content */}
      <Routes>

        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/service" element={<Services />} />
        <Route path="/contact" element={<Contact />} />

        <Route
          path="*"
          element={<Navigate to="/home" replace />}
        />

      </Routes>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noreferrer"
        className="position-fixed bottom-0 end-0 m-4 bg-success rounded-circle shadow p-2 d-flex align-items-center justify-content-center"
        style={{
          width: '60px',
          height: '60px',
          zIndex: 9999
        }}
      >

        <Image
          src={imag}
          roundedCircle
          width="45"
          height="45"
          style={{ objectFit: 'cover' }}
        />

      </a>

    </div>
  );
}

export default function App() {

  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="*" element={<MainLayout />} />

      </Routes>

    </BrowserRouter>
  );
}
