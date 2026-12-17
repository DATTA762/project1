
import React from 'react'
import { Link } from 'react-router-dom';
import Card from 'react-bootstrap/Card';

export default function Contact() {
  return (
    <div>
    <div className="container py-4">
      <div className="row align-items-center g-4">

        <div className="col-lg-5">
          <h2
            className="fw-bold mb-3"
            style={{ color: '#ff7900', fontSize: '32px' }}
          >
            Let's Connect With Us!
          </h2>

          <p className="fw-bold fs-6">
            We'd love to hear from you.
          </p>

          <p className="text-secondary small">
            Have a question, need assistance, or want to
            work with us? Our team is always ready to help.
            Get in touch and we'll respond as soon as possible.
          </p>

          <div className="mt-3">
            <h6 className="fw-bold" style={{ color: '#ff7900' }}>
              Contact Information
            </h6>
            <p className="small mb-2">📧 info@company.com</p>
            <p className="small mb-2">📞 +91 98765 43210</p>
            <p className="small">📍 Hyderabad, Telangana</p>
          </div>
        </div>

        <div className="col-lg-7">
          <div className="card border-0 shadow p-3 p-md-4"
            style={{ borderRadius: '12px' }}>

            <h4 className="fw-bold mb-1">
              Send Us a Message
            </h4>
            <p className="text-muted small mb-3">
              Fill out the form below.
            </p>

            <form>
              <div className="row">
                <div className="col-md-6 mb-2">
                  <label className="form-label small fw-semibold">
                    Full Name
                  </label>
                  <input type="text" className="form-control form-control-sm"
                    placeholder="Enter your name" required />
                </div>

                <div className="col-md-6 mb-2">
                  <label className="form-label small fw-semibold">
                    Email Address
                  </label>
                  <input type="email" className="form-control form-control-sm"
                    placeholder="Enter your email" required />
                </div>
              </div>

              <div className="mb-2">
                <label className="form-label small fw-semibold">
                  Phone Number
                </label>
                <input type="tel" className="form-control form-control-sm"
                  placeholder="Enter phone number" />
              </div>

              <div className="mb-2">
                <label className="form-label small fw-semibold">
                  Subject
                </label>
                <input type="text" className="form-control form-control-sm"
                  placeholder="Enter subject" required />
              </div>

              <div className="mb-3">
                <label className="form-label small fw-semibold">
                  Your Message
                </label>
                <textarea className="form-control form-control-sm"
                  rows="3" placeholder="Write your message..."
                  required></textarea>
              </div>

              <button
                type="submit"
                className="btn btn-sm text-white fw-bold px-4"
                style={{ backgroundColor: '#ff7900' }}
              >
                Send Message →
              </button>
            </form>
          </div>
        </div>

      </div>
      </div>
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
  )
}
