
import React, { useState } from 'react'
import { Container, Form, Button, Card } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
import image1 from '../images/image1.jpeg'

export default function Login() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = (e) => {
    e.preventDefault()

    if (email && password) {
      navigate('/home')
    }
  }

  return (
    <Container
      fluid
      className="min-vh-100"
      style={{
        backgroundImage: `url(${image1})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        minHeight: '100vh'
      }}
    >
      <div className="row min-vh-100">

        {/* Left Side Description */}
        <div className="col-md-7 text-white d-flex flex-column justify-content-center align-items-center p-5">

          <h1>Welcome to you!</h1>
          <h3>Our Website</h3>

          <p className="text-center">
            Welcome to our website.
            Login to explore our services
            and enjoy our features.
          </p>

        </div>

        {/* Right Side Login Form */}
        <div className="col-md-5 d-flex justify-content-center align-items-center p-4">

          <Card
            className="p-4 shadow w-100"
            style={{
              maxWidth: '400px',
              backgroundColor: 'rgba(255,255,255,0.9)'
            }}
          >
            <Card.Body>

              <h2 className="text-center mb-4">Login</h2>

              <Form onSubmit={handleLogin}>

                <Form.Group className="mb-3">
                  <Form.Label>Email Address</Form.Label>

                  <Form.Control
                    type="email"
                    placeholder="Enter email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Password</Form.Label>

                  <Form.Control
                    type="password"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </Form.Group>

                <Button
                  variant="primary"
                  type="submit"
                  className="w-100"
                >
                  Login
                </Button>

              </Form>

            </Card.Body>
          </Card>

        </div>
      </div>
    </Container>
  )
}
