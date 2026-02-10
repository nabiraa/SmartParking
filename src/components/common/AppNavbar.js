import React from 'react';
import { Navbar, Container, Nav, Button } from 'react-bootstrap';
import { Home, Shield, LayoutDashboard, LogOut } from 'lucide-react';

function AppNavbar({ userRole, currentPage, onNavigate, onLogout }) {
  
  const linkStyle = (pageName) => ({
    color: currentPage === pageName ? '#00f2ff' : '#94a3b8',
    cursor: 'pointer',
    fontWeight: currentPage === pageName ? 'bold' : 'normal',
    fontSize: '1.05rem', // Slightly larger text
    marginLeft: '15px'    // More space between links
  });

  return (
    <Navbar 
      variant="dark" 
      expand="lg" 
      sticky="top" 
      // INCREASED PADDING HERE (py-4)
      className="py-4"
      style={{ 
        background: 'rgba(15, 23, 42, 0.95)', 
        borderBottom: '1px solid rgba(0, 242, 255, 0.2)', 
        zIndex: 1050,
        backdropFilter: 'blur(10px)'
      }}
    >
      <Container>
        <Navbar.Brand 
          onClick={() => onNavigate(userRole)} 
          style={{ 
            cursor: 'pointer', 
            color: 'white', 
            fontWeight: '900', 
            fontSize: '1.6rem', // Larger Logo
            fontFamily: "'Orbitron', sans-serif",
            letterSpacing: '1px'
          }}
        >
          Smart City Hub
        </Navbar.Brand>
        <Navbar.Toggle />
        <Navbar.Collapse>
          <Nav className="ms-auto align-items-center">
            
            {userRole === 'driver' && (
              <Nav.Link onClick={() => onNavigate('driver')} style={linkStyle('driver')}>
                <Home size={20} className="me-2 mb-1"/> Dashboard
              </Nav.Link>
            )}

            {userRole === 'warden' && (
              <Nav.Link onClick={() => onNavigate('warden')} style={linkStyle('warden')}>
                <Shield size={20} className="me-2 mb-1"/> Panel
              </Nav.Link>
            )}

            {userRole === 'admin' && (
              <Nav.Link onClick={() => onNavigate('admin')} style={linkStyle('admin')}>
                <LayoutDashboard size={20} className="me-2 mb-1"/> Overview
              </Nav.Link>
            )}

            <Button 
              variant="outline-danger" 
              size="sm" 
              onClick={onLogout}
              className="ms-4 px-4 py-2 rounded-pill" // Bigger, rounder button
              style={{ fontWeight: '600' }}
            >
              <LogOut size={18} className="me-2"/> Logout
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default AppNavbar;