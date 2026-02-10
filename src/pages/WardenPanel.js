import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Badge } from 'react-bootstrap';
import { Camera, AlertTriangle, Shield, CheckCircle, Clock, MapPin, FileText } from 'lucide-react';
import 'bootstrap/dist/css/bootstrap.min.css';

// import database and AI
import { supabase } from '../lib/supabaseClient';
import { performOCR } from '../lib/ocrEngine';

function WardenPanel() {
  const [plate, setPlate] = useState('');
  const [violationType, setViolationType] = useState('overstay');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [recentActivity, setRecentActivity] = useState([]);

  // Fake "Recent Activity" Data
  // const recentActivity = [
  //   { plate: 'XYZ-9988', loc: 'Sector F-11 Markaz', type: 'Overstay', time: '10 mins ago', color: 'warning' },
  //   { plate: 'LMN-5544', loc: 'Blue Area Main Rd', type: 'Illegal Park', time: '25 mins ago', color: 'danger' },
  //   { plate: 'ICT-1011', loc: 'Centaurus Mall Exit', type: 'Unpaid', time: '1 hour ago', color: 'secondary' },
  // ];

  const fetchViolations = async () => {
    const { data, error } = await supabase
      .from('violations')
      .select('*')
      .order('time', { ascending: false })
      .limit(5);

    if (!error) setRecentActivity(data);
  };

  useEffect(() => {
    fetchViolations();
  }, []);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setLoading(true);
    try {
      const detectedPlate = await performOCR(file);
      setPlate(detectedPlate.toUpperCase());
    } catch (err) {
      console.error("OCR Error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { error } = await supabase
      .from('violations')
      .insert([
        { 
          plate_number: plate, 
          reason: violationType, 
          status: 'unpaid',
          time: new Date() // Matching your schema
        }
      ]);

    if (!error) {
      setSubmitted(true);
      setPlate('');
      fetchViolations(); // Refresh the side list
      setTimeout(() => setSubmitted(false), 3000);
    } else {
      alert("Database Error: " + error.message);
    }
  };

  // --- STYLES (Matching Landing Page) ---
  const glassCardStyle = {
    background: 'rgba(15, 23, 42, 0.7)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(0, 242, 255, 0.3)',
    borderRadius: '16px',
    color: 'white',
    boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)',
  };

  const inputStyle = {
    background: 'rgba(15, 23, 42, 0.8)',
    border: '1px solid rgba(0, 242, 255, 0.3)',
    color: 'white',
    borderRadius: '8px',
    padding: '10px 15px'
  };

  const labelStyle = {
    color: '#94a3b8',
    marginBottom: '8px',
    fontSize: '0.9rem',
    fontWeight: '500'
  };

  return (
    <div style={{ 
      background: 'linear-gradient(180deg, #0f172a 0%, #1e293b 100%)',
      minHeight: '100vh',
      color: 'white',
      paddingBottom: '40px'
    }}>
      {/* Font Imports */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&family=Orbitron:wght@400;700;900&family=Inter:wght@400;500;600;700&display=swap');
          .form-control:focus, .form-select:focus {
            background-color: rgba(15, 23, 42, 0.9);
            color: white;
            border-color: #00f2ff;
            box-shadow: 0 0 10px rgba(0, 242, 255, 0.3);
          }
          /* Custom Scrollbar for the list */
          ::-webkit-scrollbar { width: 8px; }
          ::-webkit-scrollbar-track { background: rgba(15, 23, 42, 0.5); }
          ::-webkit-scrollbar-thumb { background: rgba(0, 242, 255, 0.3); border-radius: 4px; }
        `}
      </style>

      <Container className="pt-5">
        
        {/* Header Section */}
        <div className="d-flex align-items-center mb-5">
          <div 
            className="p-3 rounded-circle me-3"
            style={{ 
              background: 'rgba(0, 242, 255, 0.1)', 
              border: '1px solid rgba(0, 242, 255, 0.5)',
              boxShadow: '0 0 20px rgba(0, 242, 255, 0.2)'
            }}
          >
            <Shield size={40} color="#00f2ff" />
          </div>
          <div>
            <h2 className="mb-1" style={{ 
              fontFamily: "'Orbitron', sans-serif",
              fontWeight: '900',
              background: 'linear-gradient(135deg, #ffffff 0%, #00f2ff 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontSize: '2.5rem'
            }}>
              Warden Portal
            </h2>
            <p className="m-0" style={{ color: '#94a3b8', fontFamily: "'Inter', sans-serif" }}>
              Enforcement & Violation Management System
            </p>
          </div>
        </div>
        
        <Row className="g-4">
          
          {/* Left Column: Violation Report Form */}
          <Col md={7} lg={8}>
            <Card style={glassCardStyle} className="h-100 border-0">
              <Card.Header className="bg-transparent border-bottom border-secondary py-3">
                <div className="d-flex align-items-center">
                  <AlertTriangle size={20} className="text-danger me-2" />
                  <h5 className="m-0 fw-bold" style={{ color: '#ef4444', fontFamily: "'Orbitron', sans-serif" }}>
                    Report New Violation
                  </h5>
                </div>
              </Card.Header>

              <Card.Body className="p-4">
                {submitted && (
                  <Alert variant="success" className="d-flex align-items-center mb-4" style={{ background: 'rgba(16, 185, 129, 0.2)', border: '1px solid #10b981', color: '#fff' }}>
                    <CheckCircle size={20} className="me-2" />
                    <strong>Success:</strong> Violation report uploaded to central server.
                  </Alert>
                )}
                
                <Form onSubmit={handleSubmit}>
  {/* Image Upload Area */}
  <Form.Group className="mb-4 text-center p-5 rounded" style={{
    border: '2px dashed rgba(0, 242, 255, 0.3)',
    background: 'rgba(0, 242, 255, 0.05)',
    cursor: 'pointer',
    transition: 'all 0.3s'
  }}>
    {loading ? (
      <div className="py-2">
        <div className="spinner-border text-info mb-2" role="status"></div>
        <p className="text-info" style={{ fontFamily: "'Inter', sans-serif" }}>AI Scanning Plate...</p>
      </div>
    ) : (
      <>
        <Camera size={48} color="#00f2ff" className="mb-3" />
        <br />
        <Form.Label 
          htmlFor="plate-upload" 
          className="btn btn-sm px-4 py-2" 
          style={{
            background: 'rgba(0, 242, 255, 0.1)',
            border: '1px solid #00f2ff',
            color: '#00f2ff',
            fontWeight: 'bold',
            borderRadius: '20px',
            cursor: 'pointer'
          }}
        >
          Upload Evidence Photo
        </Form.Label>
        <Form.Control 
          id="plate-upload"
          type="file" 
          accept="image/*" 
          className="d-none" 
          onChange={handleImageUpload} 
        />
        <Form.Text className="d-block mt-3" style={{ color: '#94a3b8', fontSize: '0.85rem' }}>
          AI will auto-detect license plate and vehicle type
        </Form.Text>
      </>
    )}
  </Form.Group>

  <Row>
    <Col md={6}>
      <Form.Group className="mb-4">
        <Form.Label style={labelStyle}>LICENSE PLATE NUMBER</Form.Label>
        <Form.Control 
          type="text" 
          placeholder="WAITING FOR SCAN..." 
          value={plate}
          onChange={(e) => setPlate(e.target.value)}
          style={{ ...inputStyle, fontFamily: "'JetBrains Mono', monospace", textTransform: 'uppercase', letterSpacing: '2px' }}
        />
      </Form.Group>
    </Col>
    <Col md={6}>
      <Form.Group className="mb-4">
        <Form.Label style={labelStyle}>VIOLATION TYPE</Form.Label>
        <Form.Select 
          value={violationType} 
          onChange={(e) => setViolationType(e.target.value)}
          style={inputStyle}
        >
          <option value="Overstayed Time">Overstayed Time Limit</option>
          <option value="Illegal Parking">Illegal Parking Zone</option>
          <option value="Unpaid Ticket">Unpaid Ticket</option>
          <option value="Obstruction">Traffic Obstruction</option>
        </Form.Select>
      </Form.Group>
    </Col>
  </Row>

  <Button 
    type="submit" 
    disabled={!plate || loading}
    className="w-100 py-3 mt-2"
    style={{
      background: 'linear-gradient(45deg, #ef4444 0%, #b91c1c 100%)',
      border: 'none',
      color: 'white',
      fontWeight: 'bold',
      fontSize: '1.1rem',
      fontFamily: "'Orbitron', sans-serif",
      boxShadow: '0 0 20px rgba(239, 68, 68, 0.4)',
      borderRadius: '8px'
    }}
  >
    {loading ? 'PROCESSING...' : 'SUBMIT VIOLATION REPORT'}
  </Button>
</Form>
              </Card.Body>
            </Card>
          </Col>

          {/* Right Column: Recent Activity Feed */}
          <Col md={5} lg={4}>
            <Card style={glassCardStyle} className="h-100 border-0">
              <Card.Header className="bg-transparent border-bottom border-secondary py-3">
                <div className="d-flex align-items-center">
                  <FileText size={20} className="text-info me-2" />
                  <h6 className="m-0 fw-bold" style={{ color: '#00f2ff', fontFamily: "'Orbitron', sans-serif" }}>
                    Recent Activity
                  </h6>
                </div>
              </Card.Header>
              
              <Card.Body className="p-0">
                <div className="list-group list-group-flush rounded-bottom">
                  {recentActivity.map((item, index) => (
                    <div 
                      key={item.id || index} 
    className="list-group-item bg-transparent border-secondary p-3"
    style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}
  >
    <div className="d-flex justify-content-between align-items-start mb-2">
      <div>
        <h6 className="fw-bold mb-1 text-white" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
          {item.plate_number}
        </h6>
        <div className="d-flex align-items-center text-muted" style={{ fontSize: '0.8rem' }}>
          <MapPin size={12} className="me-1" />
          Sector F-11 Markaz
        </div>
      </div>
      <Badge 
        bg={item.reason === 'Unpaid Ticket' ? 'danger' : 'warning'} 
        style={{ fontSize: '0.7rem' }}
      >
        {item.reason}
      </Badge>
    </div>
    <div className="d-flex align-items-center text-secondary" style={{ fontSize: '0.75rem' }}>
      <Clock size={12} className="me-1" />
      {new Date(item.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
    </div>
  </div>
                  ))}
                </div>
              </Card.Body>
              
              <Card.Footer className="bg-transparent border-top border-secondary p-3 text-center">
                <Button variant="link" className="text-decoration-none text-info p-0" style={{ fontSize: '0.9rem' }}>
                  View Full History →
                </Button>
              </Card.Footer>
            </Card>
          </Col>

        </Row>
      </Container>
    </div>
  );
}

export default WardenPanel;