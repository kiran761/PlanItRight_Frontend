import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Button, Container, Card, Alert } from 'react-bootstrap';
import EventService from '../services/eventService';

const CreateEventPage = () => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [startDateTime, setStartDateTime] = useState('');
  const [endDateTime, setEndDateTime] = useState('');
  const [location, setLocation] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const eventData = { name, description, startDateTime, endDateTime, location };

    try {
      await EventService.createEvent(eventData);
      navigate('/dashboard'); // Redirect to dashboard on success
    } catch (err) {
      setError("Failed to create event. Please check your input and try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="mt-5">
      <Card className="shadow-sm">
        <Card.Body>
          <Card.Title className="mb-4 h2">Create a New Event</Card.Title>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="eventName">
              <Form.Label>Event Name</Form.Label>
              <Form.Control type="text" value={name} onChange={(e) => setName(e.target.value)} required />
            </Form.Group>

            <Form.Group className="mb-3" controlId="eventDescription">
              <Form.Label>Description</Form.Label>
              <Form.Control as="textarea" rows={3} value={description} onChange={(e) => setDescription(e.target.value)} required />
            </Form.Group>

            <Form.Group className="mb-3" controlId="eventLocation">
              <Form.Label>Location</Form.Label>
              <Form.Control type="text" value={location} onChange={(e) => setLocation(e.target.value)} required />
            </Form.Group>

            <Form.Group className="mb-3" controlId="eventStartDateTime">
              <Form.Label>Start Date and Time</Form.Label>
              <Form.Control type="datetime-local" value={startDateTime} onChange={(e) => setStartDateTime(e.target.value)} required />
            </Form.Group>

            <Form.Group className="mb-3" controlId="eventEndDateTime">
              <Form.Label>End Date and Time</Form.Label>
              <Form.Control type="datetime-local" value={endDateTime} onChange={(e) => setEndDateTime(e.target.value)} required />
            </Form.Group>

            {error && <Alert variant="danger">{error}</Alert>}

            <Button variant="primary" type="submit" disabled={loading}>
              {loading ? 'Creating...' : 'Create Event'}
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default CreateEventPage;