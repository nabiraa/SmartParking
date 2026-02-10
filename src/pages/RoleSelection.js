import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Car, Shield, Settings, ArrowLeft } from 'lucide-react';
import 'bootstrap/dist/css/bootstrap.min.css';

function RoleSelection({ onLogin, onBack }) {
  const glassCardStyle = {
    background: 'rgba(15, 23, 42, 0.7)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(0, 242, 255, 0.3)',
    borderRadius: '16px',
    color: 'white',
    transition: 'all 0.3s ease',
    cursor: 'pointer'
  };

  return (
    <div style={{ 
      background: 'linear-gradient(180deg, #0f172a 0%, #1e293b 100%)',
      minHeight: '100vh',
      color: 'white',
      display: 'flex',
      alignItems: 'center',
      position: 'relative'
    }}>
      {/* Back Button */}
      <Button
        variant="link"
        onClick={onBack}
        style={{
          position: 'absolute',
          top: '30px',
          left: '30px',
          color: '#00f2ff',
          textDecoration: 'none',
          fontSize: '1rem',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}
      >
        <ArrowLeft size={20} /> Back to Home
      </Button>

      <Container>
        <div className="text-center mb-5">
          <h1 className="display-3 fw-bold mb-3" style={{ 
            background: 'linear-gradient(135deg, #ffffff 0%, #00f2ff 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontSize: 'clamp(2.5rem, 6vw, 4rem)'
          }}>
            Choose Your Role
          </h1>
          <p className="lead" style={{ color: '#94a3b8', fontSize: 'clamp(1rem, 2vw, 1.3rem)' }}>
            Select how you'd like to access the Smart City Hub
          </p>
        </div>

        <Row className="justify-content-center g-4">
          <Col xs={12} md={4}>
            <Card 
              className="text-center p-4"
              style={glassCardStyle}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px)';
                e.currentTarget.style.boxShadow = '0 0 30px rgba(0, 242, 255, 0.6)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
              onClick={() => onLogin('driver')}
            >
              <Card.Body>
                <Car size={70} color="#00f2ff" className="mb-4" />
                <Card.Title className="fs-2 mb-3">Driver</Card.Title>
                <Card.Text className="mb-4" style={{ color: '#cbd5e1', fontSize: '1rem' }}>
                  Find and book parking spots instantly across the city
                </Card.Text>
                <Button 
                  variant="outline-light" 
                  className="w-100"
                  style={{ 
                    borderColor: '#00f2ff',
                    color: '#00f2ff',
                    fontWeight: 'bold',
                    padding: '12px'
                  }}
                >
                  Enter Dashboard
                </Button>
              </Card.Body>
            </Card>
          </Col>

          <Col xs={12} md={4}>
            <Card 
              className="text-center p-4"
              style={glassCardStyle}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px)';
                e.currentTarget.style.boxShadow = '0 0 30px rgba(0, 242, 255, 0.6)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
              onClick={() => onLogin('warden')}
            >
              <Card.Body>
                <Shield size={70} color="#00f2ff" className="mb-4" />
                <Card.Title className="fs-2 mb-3">Warden</Card.Title>
                <Card.Text className="mb-4" style={{ color: '#cbd5e1', fontSize: '1rem' }}>
                  Manage violations and enforce parking regulations
                </Card.Text>
                <Button 
                  variant="outline-light" 
                  className="w-100"
                  style={{ 
                    borderColor: '#00f2ff',
                    color: '#00f2ff',
                    fontWeight: 'bold',
                    padding: '12px'
                  }}
                >
                  Enter Panel
                </Button>
              </Card.Body>
            </Card>
          </Col>

          <Col xs={12} md={4}>
            <Card 
              className="text-center p-4"
              style={glassCardStyle}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px)';
                e.currentTarget.style.boxShadow = '0 0 30px rgba(0, 242, 255, 0.6)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
              onClick={() => onLogin('admin')}
            >
              <Card.Body>
                <Settings size={70} color="#00f2ff" className="mb-4" />
                <Card.Title className="fs-2 mb-3">Admin</Card.Title>
                <Card.Text className="mb-4" style={{ color: '#cbd5e1', fontSize: '1rem' }}>
                  Monitor and manage city-wide parking operations
                </Card.Text>
                <Button 
                  variant="outline-light" 
                  className="w-100"
                  style={{ 
                    borderColor: '#00f2ff',
                    color: '#00f2ff',
                    fontWeight: 'bold',
                    padding: '12px'
                  }}
                >
                  Enter Command Center
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default RoleSelection;