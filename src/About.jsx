import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Card from 'react-bootstrap/Card';
import ckk from '../images/ckk.jpeg';

// Animated Counter Component
function Counter({ target, title, icon }) {
  const [count, setCount] = useState(0);
  const counterRef = useRef(null);

  useEffect(() => {
    let frame;
    let started = false;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started) {
        started = true;

        const duration = 2000;
        const startTime = performance.now();

        const updateCount = (time) => {
          const progress = Math.min(
            (time - startTime) / duration, 1
          );

          const easedProgress = 1 - Math.pow(1 - progress, 3);

          setCount(Math.floor(easedProgress * target));

          if (progress < 1) {
            frame = requestAnimationFrame(updateCount);
          }
        };

        frame = requestAnimationFrame(updateCount);
        observer.disconnect();
      }
    }, { threshold: 0.5 });

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target]);

  return (
    <Card
      ref={counterRef}
      className="text-center shadow border-0 h-100 p-4"
    >
      <Card.Body>
        <div className="display-4 mb-3">{icon}</div>

        <h1 className="display-3 fw-bold text-primary">
          {count}+
        </h1>

        <h4 className="fw-bold">{title}</h4>
      </Card.Body>
    </Card>
  );
}


// About Component
export default function About() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div>

      {/* About Us Background Image */}
      <div
        className="position-relative text-white mt-3 overflow-hidden"
        style={{ height: '500px' }}
      >
        <img
          src={ckk}
          alt="About Us"
          className="w-100 h-100"
          style={{ objectFit: 'cover' }}
        />

        {/* Dark Overlay */}
        <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-50">
        </div>

        {/* Animated Text */}
        <div
          className="position-absolute top-50 start-50 translate-middle text-center w-75"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible
              ? 'translate(-50%, -50%)'
              : 'translate(-50%, -40%)',
            transition: 'all 1.2s ease'
          }}
        >
          <h1 className="display-3 fw-bold">
            ABOUT US
          </h1>

          <p className="fs-5">
            Welcome to our website! We are dedicated to providing
            the best services and creating amazing experiences
            for our customers.
          </p>

          <Link to="/contact" className="btn btn-primary btn-lg mt-3">
            Contact Us
          </Link>
        </div>
      </div>


      {/* About Description */}
      <div className="container my-5">
        <h2 className="text-center fw-bold mb-4">
          Who We Are
        </h2>

        <p className="text-center fs-5">
          We believe in providing quality services and building
          strong relationships with our customers. Our mission
          is to deliver excellence, innovation and customer satisfaction.
        </p>
      </div>


      {/* Animated Statistics Section */}
      <div className="container-fluid bg-light py-5">

        <h2 className="text-center fw-bold mb-5">
          Our Achievements
        </h2>

        <div className="container">
          <div className="row g-4">

            <div className="col-md-4 col-12">
              <Counter
                target={50}
                title="Employees"
               
              />
            </div>

            <div className="col-md-4 col-12">
              <Counter
                target={100}
                title="Happy Clients"
                
              />
            </div>

            <div className="col-md-4 col-12">
              <Counter
                target={250}
                title="Projects Completed"
               
              />
            </div>

          </div>
        </div>
      </div>


      {/* Footer Section */}
      <Card className="bg-secondary text-white mt-4 rounded-0">

        <Card.Body>
          <div className="container">
            <div className="row">

              {/* Website Info */}
              <div className="col-md-4 mb-3">
                <h3>My Website</h3>

                <p>
                  Welcome to our website. We provide useful information
                  about education, web development, and digital marketing.
                </p>
              </div>


              {/* Navigation Links */}
              <div className="col-md-4 mb-3">
                <h3>My Pages</h3>

                <p>
                  <Link className="text-white text-decoration-none" to="/home">
                    Home
                  </Link>
                </p>

                <p>
                  <Link className="text-white text-decoration-none" to="/about">
                    About
                  </Link>
                </p>

                <p>
                  <Link className="text-white text-decoration-none" to="/contact">
                    Contact
                  </Link>
                </p>

                <p>
                  <Link className="text-white text-decoration-none" to="/service">
                    Service
                  </Link>
                </p>
              </div>


              {/* Contact Info */}
              <div className="col-md-4 mb-3">
                <h3>Contact Info</h3>

                <p>📧 info@company.com</p>
                <p>📞 +91 98765 43210</p>
                <p>📍 Hyderabad, Telangana</p>
              </div>

            </div>
          </div>
        </Card.Body>


        {/* Copyright */}
        <div className="text-center bg-dark p-3">
          <p className="mb-0">
            © 2026 My Website. All Rights Reserved.
          </p>
        </div>

      </Card>

    </div>
  );
}
