import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom'; // Import Link
import { Form, Button, Container, Row, Col, Card, Alert, Image } from 'react-bootstrap';
import AuthService from '../services/authService';
import './AuthPages.css'; // Import our new custom CSS

const LoginPage = () => {
  // ... (keep all the existing useState and handleLogin logic the same)
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage('');
    setLoading(true);

    try {
      await AuthService.login(email, password);
      navigate('/');
      window.location.reload();
    } catch (err) {
      const resMessage =
        (err.response && err.response.data && err.response.data.message) ||
        err.message ||
        'Invalid credentials. Please try again.';
      setMessage(resMessage);
      setLoading(false);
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
              <Card.Title className="text-center mb-4 h2">Welcome Back!</Card.Title>
              <Form onSubmit={handleLogin}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Email address</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="Enter email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-4" controlId="formBasicPassword">
                  <Form.Label>Password</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </Form.Group>

                <div className="d-grid mb-3">
                  <Button variant="primary" type="submit" disabled={loading} size="lg">
                    {loading && <span className="spinner-border spinner-border-sm"></span>}
                    <span> Login</span>
                  </Button>
                </div>

                {message && <Alert variant="danger">{message}</Alert>}
              </Form>
              <div className="mt-3 text-center">
                Don't have an account? <Link to="/register">Sign Up</Link>
              </div>
            </Card.Body>
          </Col>
        </Row>
      </Card>
    </Container>
  );
};

export default LoginPage;