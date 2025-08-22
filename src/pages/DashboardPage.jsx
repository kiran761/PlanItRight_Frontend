import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Card, Button, Spinner, Alert, Row, Col, Container } from 'react-bootstrap';
import EventService from '../services/eventService';
import AuthService from '../services/authService';

// Import some icons
import { FaPlus, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';

const DashboardPage = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [userEmail, setUserEmail] = useState('');

  useEffect(() => {
    const currentUserEmail = AuthService.getUserEmail();
    setUserEmail(currentUserEmail);

    const fetchEvents = async () => {
      try {
        const response = await EventService.getAllEvents();
        setEvents(response.data);
      } catch (err) {
        const errorMessage = (err.response?.data?.message) ||
                             "An error occurred while fetching events. Your session may have expired.";
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  if (loading) {
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" variant="primary" />
        <p className="mt-2">Loading your events...</p>
      </div>
    );
  }

  if (error) {
    return <Alert variant="danger">{error}</Alert>;
  }

  return (
    <Container fluid="lg" className="py-4">
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap">
        <div>
          <h1 className="h2">My Events</h1>
          <p className="text-muted">Welcome back, {userEmail}</p>
        </div>
        <Button as={Link} to="/create-event" variant="primary" className="d-flex align-items-center">
          <FaPlus className="me-2" />
          Create New Event
        </Button>
      </div>

      {events.length === 0 ? (
        <Card className="text-center shadow-sm">
          <Card.Body className="p-5">
            <Card.Title className="h4">No events yet!</Card.Title>
            <Card.Text className="text-muted">
              Click the button above to get started and plan your first event.
            </Card.Text>
          </Card.Body>
        </Card>
      ) : (
        <Row xs={1} md={2} lg={3} className="g-4">
          {events.map((event) => (
            <Col key={event.id}>
              <Card className="h-100 shadow-sm border-0">
                <Card.Body className="d-flex flex-column">
                  <Card.Title className="h5 mb-3">{event.name}</Card.Title>
                  <div className="text-muted mb-3">
                    <div className="d-flex align-items-center mb-2">
                      <FaCalendarAlt className="me-2" />
                      <span>
                        {new Date(event.startDateTime).toLocaleDateString('en-IN', {
                          year: 'numeric', month: 'short', day: 'numeric'
                        })}
                      </span>
                    </div>
                    <div className="d-flex align-items-center">
                      <FaMapMarkerAlt className="me-2" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                  <Card.Text className="flex-grow-1">{event.description.substring(0, 100)}...</Card.Text>
                  <Button as={Link} to={`/events/${event.id}`} variant="outline-primary" className="mt-auto">
                    Manage Event
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
};

export default DashboardPage;