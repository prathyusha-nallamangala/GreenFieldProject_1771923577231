import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';

const AdminDashboardPage = () => {
  const navigate = useNavigate();
  const [userInfo, setUserInfo] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const storedUserInfo = localStorage.getItem('userInfo');
    if (storedUserInfo) {
      const user = JSON.parse(storedUserInfo);
      setUserInfo(user);
      // A simplified check for admin role for now. Real implementation needs more robust check.
      setIsAdmin(user.roles && user.roles.some(role => role.name === 'admin'));
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const handleUserManagementClick = () => {
    navigate('/admin/users');
  };

  const handleRoleManagementClick = () => {
    // navigate('/admin/roles'); // Future feature
    alert('Role Management coming soon!');
  };

  if (!userInfo) {
    return <Container>Loading...</Container>;
  }

  if (!isAdmin) {
    return (
      <Container>
        <h1>Access Denied</h1>
        <p>You do not have administrative privileges to view this page.</p>
      </Container>
    );
  }

  return (
    <Container>
      <h1>Admin Dashboard</h1>
      <Row>
        <Col md={4} className="mb-4">
          <Card className="text-center">
            <Card.Body>
              <Card.Title>User Management</Card.Title>
              <Card.Text>Create, view, update, and delete user accounts.</Card.Text>
              <Button variant="primary" onClick={handleUserManagementClick}>
                Manage Users
              </Button>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4} className="mb-4">
          <Card className="text-center">
            <Card.Body>
              <Card.Title>Role Management</Card.Title>
              <Card.Text>Define and manage user roles and permissions.</Card.Text>
              <Button variant="secondary" onClick={handleRoleManagementClick}>
                Manage Roles
              </Button>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4} className="mb-4">
          <Card className="text-center">
            <Card.Body>
              <Card.Title>Audit Logs</Card.Title>
              <Card.Text>Review administrative actions and system events.</Card.Text>
              <Button variant="info" disabled>
                View Logs (Coming Soon)
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default AdminDashboardPage;
