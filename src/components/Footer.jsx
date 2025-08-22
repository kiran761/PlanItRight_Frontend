// src/components/Footer.jsx
import { Container } from 'react-bootstrap';

const Footer = () => {
  return (
    <footer className="footer bg-dark text-white mt-auto py-3">
      <Container className="text-center">
        <span>© {new Date().getFullYear()} PlanItRight.</span>
      </Container>
    </footer>
  );
};

export default Footer;