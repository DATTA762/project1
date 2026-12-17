
import React from 'react';
import { Link } from 'react-router-dom';
import Carousel from 'react-bootstrap/Carousel';
import Card from 'react-bootstrap/Card';
import Image from 'react-bootstrap/Image';
import ckk from '../images/ckk.jpeg'
import d from '../images/d.jpeg'
import ck from '../images/ck.jpeg'
import imag5 from '../images/imag5.jpeg';
import image3 from '../images/image3.jpeg';
import image4 from '../images/image4.jpeg';

export default function Home() {
  return (
    <div className='mt-3'>

      {/* Home Heading */}
      
      {/* Image Carousel */}
      <Carousel interval={3000} ride="carousel">
        <Carousel.Item>
          <img
            className="d-block w-100"
            src={ck}
            alt="First slide"
            style={{ height: '400px',width:'200px' }}
          />
          <Carousel.Caption>
            <h3 style={{backgroundColor:'red'}}>Welcome to Our Website</h3>
            <p style={{backgroundColor:'gold'}}>Discover innovative solutions, explore our wide range of services,
    and stay updated with the latest news and exciting opportunities.
    We are here to make your experience simple, smooth, and memorable!</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100"
            src={ckk}
            alt="Second slide"
            style={{ height: '400px'}}
          />
          <Carousel.Caption>
            <h3 style={{backgroundColor:'violet'}} >Our Services</h3>
            <p style={{backgroundColor:'red',color:'yellowgreen'}}>We bring creativity, quality, and innovation together
            to deliver solutions that exceed your expectations.</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100"
            src={d}
            alt="Third slide"
            style={{ height: '400px'}}
          />
          <Carousel.Caption>
            
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>

      {/* Education Section */}
      <div className="container mt-4">
        <div className="row align-items-center mb-4">

          <div className="col-md-5 mb-3">
            <Image
              src={imag5}
              fluid
              thumbnail
              style={{ height: '300px', width: '100%' }}
            />
          </div>

          <div className="col-md-7 mb-3">
            <Card className="bg-success text-warning h-100">
              <Card.Body>
                <Card.Title>E-commerce</Card.Title>
                <Card.Text>
                E-commerce is the process of buying and selling products and services through the internet. It allows customers to shop online anytime and from anywhere. Customers can purchase products such as clothes, electronics, groceries, and accessories. E-commerce websites provide different payment options like credit cards, debit cards, UPI, and cash on delivery. It saves time and makes shopping easy and convenient. Customers can compare products, check prices, and read reviews before purchasing. Popular e-commerce platforms include Amazon, Flipkart, and Myntra. E-commerce plays an important role in modern business by connecting sellers and customers around the world.
                </Card.Text>
              </Card.Body>
            </Card>
          </div>

        </div>

        {/* Web Development Section */}
        <div className="row align-items-center mb-4">

          <div className="col-md-7 mb-3">
            <Card className="bg-primary text-white h-100">
              <Card.Body>
                <Card.Title>Web Development</Card.Title>
                <Card.Text>
                  We provide professional web development services to create
                  attractive, responsive, and user-friendly websites. Our goal
                  is to help businesses establish a strong online presence
                  through innovative designs and powerful web technologies.
                  We develop websites that are fast, secure, mobile-friendly,
                  and optimized for better performance.
                </Card.Text>
              </Card.Body>
            </Card>
          </div>

          <div className="col-md-5 mb-3">
            <Image
              src={image3}
              fluid
              thumbnail
              style={{ height: '300px', width: '100%', objectFit: 'cover' }}
            />
          </div>

        </div>

        {/* Digital Marketing Section */}
        <div className="row align-items-center mb-4">

          <div className="col-md-5 mb-3">
            <Image
              src={image4}
              fluid
              thumbnail
              style={{ height: '300px', width: '100%' }}
            />
          </div>

          <div className="col-md-7 mb-3">
            <Card className="bg-danger text-white h-100">
              <Card.Body>
                <Card.Title>Digital Marketing</Card.Title>
                <Card.Text>
                  Digital marketing is the process of promoting products
                  and services through the internet and digital technologies.
                  It includes social media marketing, email marketing,
                  search engine optimization, and content marketing.
                  Digital marketing helps businesses reach more customers,
                  increase brand awareness, and improve sales. It is an
                  essential part of modern business and provides many
                  opportunities for future careers.
                </Card.Text>
              </Card.Body>
            </Card>
          </div>

        </div>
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
