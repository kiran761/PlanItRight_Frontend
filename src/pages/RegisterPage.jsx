import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Form, Button, Container, Row, Col, Card, Alert, Image } from 'react-bootstrap';
import AuthService from '../services/authService';
import './AuthPages.css'; // Import the shared CSS

const RegisterPage = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    try {
      const response = await AuthService.register(firstName, lastName, email, password);
      setMessage(response.data + " You will be redirected to login shortly.");
      // Redirect to login page after a short delay
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err) {
      const resMessage = (err.response && err.response.data) || err.message || err.toString();
      setError(resMessage);
    }
  };

  return (
    <Container fluid className="vh-100 d-flex align-items-center justify-content-center">
      <Card className="shadow-lg" style={{ width: '60rem', minHeight: '30rem' }}>
        <Row className="g-0">
          {/* Left Column: Image */}
          <Col md={6} className="d-none d-md-block">
            <Image src="/images/auth-image.jpg" className="auth-image rounded-start" />
          </Col>

          {/* Right Column: Form */}
          <Col md={6} className="d-flex align-items-center">
            <Card.Body className="p-5">
              <Card.Title className="text-center mb-4 h2">Create Your Account</Card.Title>
              <Form onSubmit={handleRegister}>
                {/* First Name and Last Name in one row */}
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3" controlId="formFirstName">
                      <Form.Label>First Name</Form.Label>
                      <Form.Control type="text" placeholder="John" value={firstName} onChange={(e) => setFirstName(e.target.value)} required />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3" controlId="formLastName">
                      <Form.Label>Last Name</Form.Label>
                      <Form.Control type="text" placeholder="Doe" value={lastName} onChange={(e) => setLastName(e.target.value)} required />
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Email address</Form.Label>
                  <Form.Control type="email" placeholder="Enter email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                </Form.Group>

                <Form.Group className="mb-4" controlId="formBasicPassword">
                  <Form.Label>Password</Form.Label>
                  <Form.Control type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                </Form.Group>

                <div className="d-grid mb-3">
                  <Button variant="primary" type="submit" size="lg">Sign Up</Button>
                </div>

                {message && <Alert variant="success">{message}</Alert>}
                {error && <Alert variant="danger">{error}</Alert>}
              </Form>
              <div className="mt-3 text-center">
                Already have an account? <Link to="/login">Sign In</Link>
              </div>
            </Card.Body>
          </Col>
        </Row>
      </Card>
    </Container>
  );
};

export default RegisterPage;