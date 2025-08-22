import { useState, useEffect, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Card, Spinner, Alert, Button, Container, Form, Modal, ListGroup, InputGroup, ProgressBar, Row, Col, Table } from 'react-bootstrap';
import EventService from '../services/eventService';
import GuestService from '../services/guestService';
import VendorService from '../services/vendorService';
import TaskService from '../services/taskService';
import BudgetItemService from '../services/budgetItemService';
import { FaUsers, FaTruck, FaTasks, FaPiggyBank, FaEdit, FaTrash, FaPlus } from 'react-icons/fa';

const EventDetailPage = () => {
  const { eventId } = useParams();
  const navigate = useNavigate();

  // State for data
  const [event, setEvent] = useState(null);
  const [guests, setGuests] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [budgetItems, setBudgetItems] = useState([]);

  // State for UI control
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // State for forms and modals
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showVendorModal, setShowVendorModal] = useState(false);
  const [newVendorData, setNewVendorData] = useState({ name: '', serviceCategory: '', totalCost: '', paidAmount: '0.00' });
  const [newTaskDescription, setNewTaskDescription] = useState('');
  const [showBudgetModal, setShowBudgetModal] = useState(false);
  const [newBudgetItemData, setNewBudgetItemData] = useState({ itemName: '', category: '', estimatedCost: '', actualCost: '' });

  useEffect(() => {
    const fetchAllEventData = async () => {
      setLoading(true);
      try {
        const [eventResponse, guestsResponse, vendorsResponse, tasksResponse, budgetResponse] = await Promise.all([
          EventService.getEventById(eventId),
          GuestService.getGuestsForEvent(eventId),
          VendorService.getVendorsForEvent(eventId),
          TaskService.getTasksForEvent(eventId),
          BudgetItemService.getBudgetItemsForEvent(eventId)
        ]);

        setEvent(eventResponse.data);
        setGuests(guestsResponse.data);
        setVendors(vendorsResponse.data);
        setTasks(tasksResponse.data);
        setBudgetItems(budgetResponse.data);

        setFormData({
          name: eventResponse.data.name,
          description: eventResponse.data.description,
          location: eventResponse.data.location,
          startDateTime: eventResponse.data.startDateTime.slice(0, 16),
          endDateTime: eventResponse.data.endDateTime.slice(0, 16),
        });
      } catch (err) {
        setError('Failed to fetch event data. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    fetchAllEventData();
  }, [eventId]);

  // --- Memoized calculations for budget totals ---
  const budgetTotals = useMemo(() => {
    return budgetItems.reduce((acc, item) => {
      acc.estimated += Number(item.estimatedCost) || 0;
      acc.actual += Number(item.actualCost) || 0;
      return acc;
    }, { estimated: 0, actual: 0 });
  }, [budgetItems]);

  const budgetProgress = budgetTotals.estimated > 0 ? (budgetTotals.actual / budgetTotals.estimated) * 100 : 0;

  // --- All Handlers ---
  const handleInputChange = (e) => { const { name, value } = e.target; setFormData({ ...formData, [name]: value }); };
  const handleUpdateEvent = async (e) => { e.preventDefault(); try { const response = await EventService.updateEvent(eventId, formData); setEvent(response.data); setIsEditing(false); } catch (err) { setError('Failed to update event.'); } };
  const handleDeleteEvent = async () => { try { await EventService.deleteEvent(eventId); navigate('/dashboard'); } catch (err) { setError('Failed to delete event.'); setShowDeleteModal(false); } };
  const handleRsvpChange = async (guestId, newStatus) => { const originalGuests = [...guests]; setGuests(guests.map(g => g.id === guestId ? { ...g, rsvpStatus: newStatus } : g)); try { const guestToUpdate = originalGuests.find(g => g.id === guestId); const updatedGuestData = { name: guestToUpdate.name, email: guestToUpdate.email, rsvpStatus: newStatus }; await GuestService.updateGuest(eventId, guestId, updatedGuestData); } catch (err) { setError('Failed to update RSVP status.'); setGuests(originalGuests); } };
  const handleDeleteGuest = async (guestId) => { if (window.confirm('Are you sure you want to remove this guest?')) { try { await GuestService.deleteGuest(eventId, guestId); setGuests(guests.filter(g => g.id !== guestId)); } catch (err) { setError('Failed to remove guest.'); } } };
  const handleVendorFormChange = (e) => { const { name, value } = e.target; setNewVendorData({ ...newVendorData, [name]: value }); };
  const handleAddVendor = async (e) => { e.preventDefault(); try { const response = await VendorService.addVendorToEvent(eventId, newVendorData); setVendors([...vendors, response.data]); setShowVendorModal(false); setNewVendorData({ name: '', serviceCategory: '', totalCost: '', paidAmount: '0.00' }); } catch (err) { setError('Failed to add vendor.'); } };
  const handleDeleteVendor = async (vendorId) => { if (window.confirm('Are you sure you want to delete this vendor?')) { try { await VendorService.deleteVendor(eventId, vendorId); setVendors(vendors.filter(v => v.id !== vendorId)); } catch (err) { setError('Failed to delete vendor.'); } } };
  const handleAddTask = async (e) => { e.preventDefault(); if (!newTaskDescription.trim()) return; try { const response = await TaskService.addTaskToEvent(eventId, { description: newTaskDescription, completed: false }); setTasks([...tasks, response.data]); setNewTaskDescription(''); } catch (err) { setError('Failed to add task.'); } };
  const handleToggleTask = async (task) => { const originalTasks = [...tasks]; setTasks(tasks.map(t => t.id === task.id ? { ...t, completed: !t.completed } : t)); try { await TaskService.updateTask(eventId, task.id, { ...task, completed: !task.completed }); } catch (err) { setError('Failed to update task.'); setTasks(originalTasks); } };
  const handleDeleteTask = async (taskId) => { try { await TaskService.deleteTask(eventId, taskId); setTasks(tasks.filter(t => t.id !== taskId)); } catch (err) { setError('Failed to delete task.'); } };
  const handleBudgetFormChange = (e) => { const { name, value } = e.target; setNewBudgetItemData({ ...newBudgetItemData, [name]: value }); };
  const handleAddBudgetItem = async (e) => { e.preventDefault(); try { const response = await BudgetItemService.addBudgetItemToEvent(eventId, newBudgetItemData); setBudgetItems([...budgetItems, response.data]); setShowBudgetModal(false); setNewBudgetItemData({ itemName: '', category: '', estimatedCost: '', actualCost: '' }); } catch (err) { setError('Failed to add budget item.'); } };
  const handleDeleteBudgetItem = async (budgetItemId) => { if (window.confirm('Are you sure you want to delete this budget item?')) { try { await BudgetItemService.deleteBudgetItem(eventId, budgetItemId); setBudgetItems(budgetItems.filter(i => i.id !== budgetItemId)); } catch (err) { setError('Failed to delete budget item.'); } } };

  if (loading) return <div className="text-center mt-5"><Spinner animation="border" variant="primary" /></div>;
  if (error) return <Alert variant="danger">{error}</Alert>;
  if (!event) return <Alert variant="warning">Event not found.</Alert>;

  return (
    <Container className="my-4">
      <Card className="shadow-sm mb-4 border-0">
        <Card.Header as="div" className="p-3 d-flex justify-content-between align-items-center bg-transparent">
          <div>
            <h2 className="mb-0">{event.name}</h2>
            <p className="text-muted mb-0">{event.location}</p>
          </div>
          {!isEditing && (
            <div>
              <Button variant="outline-secondary" size="sm" onClick={() => setIsEditing(true)} className="me-2 d-flex align-items-center"><FaEdit className="me-2" />Edit</Button>
              <Button variant="outline-danger" size="sm" onClick={() => setShowDeleteModal(true)} className="d-flex align-items-center"><FaTrash className="me-2" />Delete</Button>
            </div>
          )}
        </Card.Header>
        <Card.Body>
          {isEditing ? (
            <Form onSubmit={handleUpdateEvent}>{/* ... Edit Form JSX ... */}</Form>
          ) : (
            <div>
              <p><strong>Description:</strong> {event.description}</p>
              <p><strong>Starts:</strong> {new Date(event.startDateTime).toLocaleString('en-IN')}</p>
              <p><strong>Ends:</strong> {new Date(event.endDateTime).toLocaleString('en-IN')}</p>
              <Button as={Link} to="/dashboard" variant="secondary" size="sm">Back to Dashboard</Button>
            </div>
          )}
        </Card.Body>
      </Card>

      <Row>
        <Col lg={6}>
          <Card className="shadow-sm mb-4 border-0 h-100">
            <Card.Header as="h3" className="d-flex align-items-center bg-transparent"><FaTasks className="me-2" /> Task Checklist</Card.Header>
            <ListGroup variant="flush">{tasks.map(task => (<ListGroup.Item key={task.id} className="d-flex justify-content-between align-items-center"><Form.Check type="checkbox" id={`task-${task.id}`} label={<span className={task.completed ? 'text-muted text-decoration-line-through' : ''}>{task.description}</span>} checked={task.completed} onChange={() => handleToggleTask(task)} /><Button variant="outline-danger" size="sm" onClick={() => handleDeleteTask(task.id)}><FaTrash /></Button></ListGroup.Item>))}</ListGroup>
            <Card.Body><Form onSubmit={handleAddTask}><InputGroup><Form.Control placeholder="Add a new task..." value={newTaskDescription} onChange={(e) => setNewTaskDescription(e.target.value)} /><Button variant="primary" type="submit"><FaPlus /></Button></InputGroup></Form></Card.Body>
          </Card>
        </Col>
        <Col lg={6}>
          <Card className="shadow-sm mb-4 border-0 h-100">
            <Card.Header as="h3" className="d-flex justify-content-between align-items-center bg-transparent"><span><FaPiggyBank className="me-2" /> Budget Tracker</span><Button variant="primary" size="sm" onClick={() => setShowBudgetModal(true)}><FaPlus className="me-2" /> Add Item</Button></Card.Header>
            <Card.Body>
              <div><span>Actual: ₹{budgetTotals.actual.toFixed(2)}</span><span className="float-end">Estimated: ₹{budgetTotals.estimated.toFixed(2)}</span></div>
              <ProgressBar now={budgetProgress} label={`${Math.round(budgetProgress)}%`} variant={budgetProgress > 100 ? 'danger' : 'success'} className="my-2" />
              <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
                <Table hover size="sm" className="mt-3">
                  <tbody>{budgetItems.map(item => (<tr key={item.id}><td>{item.itemName}</td><td className="text-end">₹{item.actualCost}</td><td><Button variant="link" className="text-danger p-0" size="sm" onClick={() => handleDeleteBudgetItem(item.id)}><FaTrash /></Button></td></tr>))}</tbody>
                </Table>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col lg={6}>
          <Card className="shadow-sm mb-4 border-0">
            <Card.Header as="h3" className="d-flex align-items-center bg-transparent"><FaUsers className="me-2" /> Guest List</Card.Header>
            <Card.Body>{/* Guest List JSX */}</Card.Body>
          </Card>
        </Col>
        <Col lg={6}>
          <Card className="shadow-sm mb-4 border-0">
            <Card.Header as="h3" className="d-flex justify-content-between align-items-center bg-transparent"><span><FaTruck className="me-2" /> Vendors</span><Button variant="primary" size="sm" onClick={() => setShowVendorModal(true)}><FaPlus className="me-2" />Add Vendor</Button></Card.Header>
            <Card.Body>{/* Vendor List JSX */}</Card.Body>
          </Card>
        </Col>
      </Row>

      <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)}>
        <Modal.Header closeButton><Modal.Title>Confirm Deletion</Modal.Title></Modal.Header>
        <Modal.Body>Are you sure you want to delete the event "{event?.name}"? This action cannot be undone.</Modal.Body>
        <Modal.Footer><Button variant="secondary" onClick={() => setShowDeleteModal(false)}>Cancel</Button><Button variant="danger" onClick={handleDeleteEvent}>Confirm Delete</Button></Modal.Footer>
      </Modal>

      <Modal show={showVendorModal} onHide={() => setShowVendorModal(false)}>
        <Modal.Header closeButton><Modal.Title>Add New Vendor</Modal.Title></Modal.Header>
        <Form onSubmit={handleAddVendor}><Modal.Body><Form.Group className="mb-3"><Form.Label>Vendor Name</Form.Label><Form.Control type="text" name="name" value={newVendorData.name} onChange={handleVendorFormChange} required /></Form.Group><Form.Group className="mb-3"><Form.Label>Service Category</Form.Label><Form.Control type="text" name="serviceCategory" value={newVendorData.serviceCategory} onChange={handleVendorFormChange} required /></Form.Group><Form.Group className="mb-3"><Form.Label>Total Cost</Form.Label><Form.Control type="number" step="0.01" name="totalCost" value={newVendorData.totalCost} onChange={handleVendorFormChange} /></Form.Group><Form.Group className="mb-3"><Form.Label>Amount Paid</Form.Label><Form.Control type="number" step="0.01" name="paidAmount" value={newVendorData.paidAmount} onChange={handleVendorFormChange} /></Form.Group></Modal.Body><Modal.Footer><Button variant="secondary" onClick={() => setShowVendorModal(false)}>Cancel</Button><Button variant="primary" type="submit">Save Vendor</Button></Modal.Footer></Form>
      </Modal>

      <Modal show={showBudgetModal} onHide={() => setShowBudgetModal(false)}>
        <Modal.Header closeButton><Modal.Title>Add Budget Item</Modal.Title></Modal.Header>
        <Form onSubmit={handleAddBudgetItem}><Modal.Body><Form.Group className="mb-3"><Form.Label>Item Name</Form.Label><Form.Control type="text" name="itemName" value={newBudgetItemData.itemName} onChange={handleBudgetFormChange} required /></Form.Group><Form.Group className="mb-3"><Form.Label>Category</Form.Label><Form.Control type="text" name="category" value={newBudgetItemData.category} onChange={handleBudgetFormChange} required /></Form.Group><Form.Group className="mb-3"><Form.Label>Estimated Cost</Form.Label><Form.Control type="number" step="0.01" name="estimatedCost" value={newBudgetItemData.estimatedCost} onChange={handleBudgetFormChange} /></Form.Group><Form.Group className="mb-3"><Form.Label>Actual Cost</Form.Label><Form.Control type="number" step="0.01" name="actualCost" value={newBudgetItemData.actualCost} onChange={handleBudgetFormChange} /></Form.Group></Modal.Body><Modal.Footer><Button variant="secondary" onClick={() => setShowBudgetModal(false)}>Cancel</Button><Button variant="primary" type="submit">Save Item</Button></Modal.Footer></Form>
      </Modal>
    </Container>
  );
};

export default EventDetailPage;