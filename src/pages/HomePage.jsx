import { Container, Button, Row, Col, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaUsers, FaTruck, FaTasks, FaPiggyBank } from 'react-icons/fa';
import './HomePage.css';
import AuthService from '../services/authService';

// ... (The FeaturesSection and CTASection components can remain the same)

const HeroSection = () => {
  const currentUser = AuthService.getCurrentUser();
  return (
    <div className="hero-section text-center">
        {currentUser ? (
          <div>
            <h1 className="display-4 fw-bold">Welcome Back!</h1>
            <p className="lead my-4" style={{ color: '#f8f9fa' }}>Let's get back to planning. Your events are waiting for you.</p>
            <Button as={Link} to="/dashboard" variant="light" size="lg">Go to Your Dashboard</Button>
          </div>
        ) : (
          <div>
            <h1 className="display-3 fw-bold">Stop Stressing, Start Planning</h1>
            <p className="lead my-4" style={{ color: '#f8f9fa' }}>
              PlanItRight is the ultimate tool to manage your events with ease and confidence.
              Bring everything from guest lists to budgets into one beautiful dashboard.
            </p>
            <div className="d-grid gap-2 d-sm-flex justify-content-sm-center">
              <Button as={Link} to="/register" variant="primary" size="lg" className="px-4 gap-3">Start for Free</Button>
              <Button as={Link} to="/login" variant="outline-light" size="lg" className="px-4">I Have an Account</Button>
            </div>
          </div>
        )}
    </div>
  );
};
const FeaturesSection = () => {
  const features = [
    { icon: <FaUsers className="feature-icon" />, title: "Guest Management", text: "Effortlessly track RSVPs and manage your guest list from one place." },
    { icon: <FaTruck className="feature-icon" />, title: "Vendor Tracking", text: "Keep all your vendor contacts, contracts, and payment details organized." },
    { icon: <FaTasks className="feature-icon" />, title: "Task Checklist", text: "Stay on top of every detail with a dynamic and interactive to-do list." },
    { icon: <FaPiggyBank className="feature-icon" />, title: "Budget Control", text: "Monitor your spending with an easy-to-use budget tracker and visual summaries." },
  ];

  return (
    <Container className="py-5">
      <h2 className="text-center display-5 mb-5">Everything You Need, All in One Place</h2>
      <Row>
        {features.map((feature, index) => (
          <Col md={6} lg={3} key={index} className="mb-4">
            <Card className="h-100 text-center feature-card border-0">
              <Card.Body className="p-4">
                {feature.icon}
                <Card.Title as="h4" className="mb-3">{feature.title}</Card.Title>
                <Card.Text className="text-muted">{feature.text}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

const CTASection = () => {
   return (
    <Container className="py-5">
        <div className="p-5 text-center cta-section">
            <h2 className="display-6">Ready to Start Planning?</h2>
            <p className="lead text-muted my-4">Sign up today and take control of your next event. It's free!</p>
            <Button as={Link} to="/register" variant="primary" size="lg">Create Your First Event</Button>
        </div>
    </Container>
   )
}

const HomePage = () => {
  return (
    <div style={{ backgroundColor: '#f8f9fa' }}>
      <Container fluid="lg" className="py-5">
        <HeroSection />
      </Container>
      <FeaturesSection />
      {/* CTA Section can be removed if the hero is strong enough, or kept */}
    </div>
  );
};

export default HomePage;