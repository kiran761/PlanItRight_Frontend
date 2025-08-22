import { useState, useEffect } from 'react';
import { Container, Nav, Navbar } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import AuthService from '../services/authService';
// 1. Import an icon instead of the logo image
import { FaCalendarCheck } from 'react-icons/fa';

const Header = () => {
  const [currentUser, setCurrentUser] = useState(undefined);
  const navigate = useNavigate();

  useEffect(() => {
    const user = AuthService.getCurrentUser();
    if (user) {
      setCurrentUser(user);
    }
  }, []);

  const handleLogout = () => {
    AuthService.logout();
    setCurrentUser(undefined);
    navigate('/');
  };

  return (
    <Navbar expand="lg" bg="light" data-bs-theme="light" className="shadow-sm">
      <Container>
        {/* 2. Replace the <img> tag with styled text and an icon */}
        <Navbar.Brand as={Link} to="/" className="fw-bold fs-4">
          <FaCalendarCheck className="me-2 text-primary" style={{ verticalAlign: '-.125em' }}/>
          <span className="text-primary">PlanIt</span>Right
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            {currentUser ? (
              <>
                <Nav.Link as={Link} to="/dashboard">Dashboard</Nav.Link>
                <Nav.Link onClick={handleLogout}>Logout</Nav.Link>
              </>
            ) : (
              <>
                <Nav.Link as={Link} to="/login">Login</Nav.Link>
                <Nav.Link as={Link} to="/register">Register</Nav.Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;