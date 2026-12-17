
import React from 'react';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';

import image2 from '../images/image2.jpeg';
import image3 from '../images/image3.jpeg';
import image4 from '../images/image4.jpeg';
import imag5 from '../images/imag5.jpeg';
import img6 from '../images/img6.jpeg';
import img7 from '../images/img7.jpeg';

export default function Services() {

  const images = [
    image2, image3, image4, imag5, img6, img7
  ];

  const titles = [
    'Education',
    'Web Development',
    'Digital Marketing',
    'Ecommerce',
    'Mobile Development',
    'Print Media'
  ];

  return (
    <div>

      <style>
        {`
          .service-card {
            transition: transform 0.4s ease;
            cursor: pointer;
          }

          .service-card:hover {
            transform: scale(1.08);
          }
        `}
      </style>

      {/* Services Section */}
      <h1 style={{ textAlign: 'center', margin: '30px' }}>
        Our Services
      </h1>

      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '50px',
          flexWrap: 'wrap',
          marginBottom: '30px'
        }}
      >
        {images.map((item, index) => (
          <Card
            key={index}
            className="service-card"
            style={{ width: '18rem' }}
          >

            <Card.Img
              variant="top"
              src={item}
              style={{
                height: '200px',
               
              }}
            />

            <Card.Body>
              <Card.Title style={{ textAlign: 'center' }}>
                {titles[index]}
              </Card.Title>
            </Card.Body>

          </Card>
        ))}
      </div>

      {/* Footer Section */}
      <Card className="bg-secondary text-white mt-4 rounded-0">

        <Card.Body>
          <div className="container">
            <div className="row">

              <div className="col-md-4 mb-3">
                <h3>My Website</h3>
                <p>
                  Welcome to our website. We provide useful information
                  about education, web development, and digital marketing.
                </p>
              </div>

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

              <div className="col-md-4 mb-3">
                <h3>Contact Info</h3>
                <p>📧 info@company.com</p>
                <p>📞 +91 98765 43210</p>
                <p>📍 Hyderabad, Telangana</p>
              </div>

            </div>
          </div>
        </Card.Body>

        <div className="text-center bg-dark p-3">
          <p className="mb-0">
            © 2026 My Website. All Rights Reserved.
          </p>
        </div>

      </Card>

    </div>
  );
}
