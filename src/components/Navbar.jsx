// src/components/Navbar.jsx
import React from 'react';
import { Navbar, Container, Button } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';

const NavbarComponent = () => {
  const { currentUser, logout } = useAuth();

  return (
    <Navbar variant="dark" expand="lg" className="shadow-sm py-3 sticky-top">
      <Container>
        <Navbar.Brand className="d-flex align-items-center gap-2 fs-2 fw-bold text-dark">
          Expense-Tracker
        </Navbar.Brand>

        {currentUser && (
          <div className="d-flex align-items-center gap-3">
            <span className="text-dark small">{currentUser.email}</span>
            <Button variant="outline-danger" size="sm" onClick={logout}>
              Logout
            </Button>
          </div>
        )}
      </Container>
    </Navbar>
  );
};

export default NavbarComponent;