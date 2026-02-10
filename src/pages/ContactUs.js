import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Navbar } from 'react-bootstrap';
import { Mail, Phone, MapPin, Send, ArrowLeft, Clock } from 'lucide-react';
import 'bootstrap/dist/css/bootstrap.min.css';

function ContactUs({ onNavigate }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for contacting us! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const glassCardStyle = {
    background: 'rgba(15, 23, 42, 0.7)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(0, 242, 255, 0.3)',
    borderRadius: '16px',
    color: 'white'
  };

  return (
    <div style={{ 
      background: 'linear-gradient(180deg, #0f172a 0%, #1e293b 100%)',
      minHeight: '100vh',
      color: 'white'
    }}>
      {/* Google Fonts */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Inter:wght@400;500;600;700&display=swap');
        `}
      </style>

      {/* Header */}
      <Navbar 
        variant="dark" 
        className="py-3"
        style={{
          background: 'rgba(15, 23, 42, 0.9)',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid rgba(0, 242, 255, 0.3)',
          position: 'sticky',
          top: 0,
          zIndex: 1000
        }}
      >
        <Container>
          <Navbar.Brand 
            href="#home" 
            style={{ 
              fontFamily: "'Orbitron', sans-serif",
              fontSize: '1.5rem',
              fontWeight: 'bold',
              background: 'linear-gradient(135deg, #ffffff 0%, #00f2ff 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: '1px'
            }}
          >
            Smart City Hub
          </Navbar.Brand>
          <Button
            variant="link"
            onClick={() => onNavigate('landing')}
            style={{
              color: '#00f2ff',
              textDecoration: 'none',
              fontFamily: "'Inter', sans-serif",
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontWeight: '600'
            }}
          >
            <ArrowLeft size={18} />
            Back to Home
          </Button>
        </Container>
      </Navbar>

      {/* Main Content */}
      <Container className="py-5">
        <div className="text-center mb-5">
          <h1 
            className="fw-bold mb-3" 
            style={{ 
              background: 'linear-gradient(135deg, #ffffff 0%, #00f2ff 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontSize: 'clamp(2.5rem, 6vw, 4rem)',
              fontFamily: "'Orbitron', sans-serif",
              fontWeight: '900'
            }}
          >
            Get in Touch
          </h1>
          <p 
            className="lead" 
            style={{ 
              color: '#94a3b8', 
              fontSize: 'clamp(1rem, 2vw, 1.3rem)',
              fontFamily: "'Inter', sans-serif"
            }}
          >
            Have questions? We'd love to hear from you.
          </p>
        </div>

        <Row className="g-4">
          {/* Contact Form */}
          <Col xs={12} lg={7}>
            <Card style={{ ...glassCardStyle, padding: '30px' }}>
              <Card.Body>
                <h3 
                  className="mb-4" 
                  style={{ 
                    color: '#00f2ff', 
                    fontFamily: "'Orbitron', sans-serif",
                    fontWeight: '700'
                  }}
                >
                  Send Us a Message
                </h3>
                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label style={{ fontFamily: "'Inter', sans-serif", fontWeight: '600' }}>
                      Your Name
                    </Form.Label>
                    <Form.Control
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      style={{
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(0, 242, 255, 0.3)',
                        color: 'white',
                        fontFamily: "'Inter', sans-serif"
                      }}
                      placeholder="John Doe"
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label style={{ fontFamily: "'Inter', sans-serif", fontWeight: '600' }}>
                      Email Address
                    </Form.Label>
                    <Form.Control
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      style={{
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(0, 242, 255, 0.3)',
                        color: 'white',
                        fontFamily: "'Inter', sans-serif"
                      }}
                      placeholder="john@example.com"
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label style={{ fontFamily: "'Inter', sans-serif", fontWeight: '600' }}>
                      Subject
                    </Form.Label>
                    <Form.Control
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      style={{
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(0, 242, 255, 0.3)',
                        color: 'white',
                        fontFamily: "'Inter', sans-serif"
                      }}
                      placeholder="How can we help?"
                    />
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label style={{ fontFamily: "'Inter', sans-serif", fontWeight: '600' }}>
                      Message
                    </Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={5}
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      style={{
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(0, 242, 255, 0.3)',
                        color: 'white',
                        fontFamily: "'Inter', sans-serif"
                      }}
                      placeholder="Tell us more about your inquiry..."
                    />
                  </Form.Group>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-100"
                    style={{
                      background: 'linear-gradient(135deg, #00f2ff 0%, #0ea5e9 100%)',
                      border: 'none',
                      fontWeight: 'bold',
                      fontFamily: "'Inter', sans-serif",
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '10px',
                      padding: '12px',
                      boxShadow: '0 0 30px rgba(0, 242, 255, 0.4)',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = '0 0 40px rgba(0, 242, 255, 0.6)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 0 30px rgba(0, 242, 255, 0.4)';
                    }}
                  >
                    <Send size={20} />
                    Send Message
                  </Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>

          {/* Contact Information */}
          <Col xs={12} lg={5}>
            <Card style={{ ...glassCardStyle, padding: '30px', marginBottom: '20px' }}>
              <Card.Body>
                <h3 
                  className="mb-4" 
                  style={{ 
                    color: '#00f2ff', 
                    fontFamily: "'Orbitron', sans-serif",
                    fontWeight: '700'
                  }}
                >
                  Contact Information
                </h3>
                
                <div className="mb-4" style={{ display: 'flex', alignItems: 'start', gap: '15px' }}>
                  <div style={{ 
                    background: 'rgba(0, 242, 255, 0.1)', 
                    padding: '12px', 
                    borderRadius: '8px',
                    border: '1px solid rgba(0, 242, 255, 0.3)'
                  }}>
                    <Mail size={24} color="#00f2ff" />
                  </div>
            
                </div>

                <div className="mb-4" style={{ display: 'flex', alignItems: 'start', gap: '15px' }}>
                  <div style={{ 
                    background: 'rgba(0, 242, 255, 0.1)', 
                    padding: '12px', 
                    borderRadius: '8px',
                    border: '1px solid rgba(0, 242, 255, 0.3)'
                  }}>
                    <Phone size={24} color="#00f2ff" />
                  </div>
                  <div>
                    <h6 style={{ color: '#00f2ff', marginBottom: '5px', fontFamily: "'Inter', sans-serif", fontWeight: '600' }}>
                      Phone
                    </h6>
                    <p style={{ color: '#cbd5e1', margin: 0, fontFamily: "'Inter', sans-serif" }}>
                      +1 (555) 123-4567
                    </p>
                  </div>
                </div>

                <div className="mb-4" style={{ display: 'flex', alignItems: 'start', gap: '15px' }}>
                  <div style={{ 
                    background: 'rgba(0, 242, 255, 0.1)', 
                    padding: '12px', 
                    borderRadius: '8px',
                    border: '1px solid rgba(0, 242, 255, 0.3)'
                  }}>
                    <MapPin size={24} color="#00f2ff" />
                  </div>
                  <div>
                    <h6 style={{ color: '#00f2ff', marginBottom: '5px', fontFamily: "'Inter', sans-serif", fontWeight: '600' }}>
                      Address
                    </h6>
                    <p style={{ color: '#cbd5e1', margin: 0, fontFamily: "'Inter', sans-serif" }}>
                      123 Smart Street<br />
                      Tech City, TC 12345<br />
                      United States
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'start', gap: '15px' }}>
                  <div style={{ 
                    background: 'rgba(0, 242, 255, 0.1)', 
                    padding: '12px', 
                    borderRadius: '8px',
                    border: '1px solid rgba(0, 242, 255, 0.3)'
                  }}>
                    <Clock size={24} color="#00f2ff" />
                  </div>
                  <div>
                    <h6 style={{ color: '#00f2ff', marginBottom: '5px', fontFamily: "'Inter', sans-serif", fontWeight: '600' }}>
                      Business Hours
                    </h6>
                    <p style={{ color: '#cbd5e1', margin: 0, fontFamily: "'Inter', sans-serif" }}>
                      Monday - Friday: 9:00 AM - 6:00 PM<br />
                      Saturday: 10:00 AM - 4:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </Card.Body>
            </Card>

            {/* Quick Response Time Card */}
            <Card style={{ ...glassCardStyle, padding: '25px', textAlign: 'center' }}>
              <Card.Body>
                <div 
                  style={{ 
                    background: 'rgba(0, 242, 255, 0.1)', 
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 15px',
                    border: '2px solid rgba(0, 242, 255, 0.5)'
                  }}
                >
                  <Send size={30} color="#00f2ff" />
                </div>
                <h5 style={{ color: '#00f2ff', marginBottom: '10px', fontFamily: "'Orbitron', sans-serif" }}>
                  Quick Response
                </h5>
                <p style={{ color: '#cbd5e1', fontSize: '0.9rem', margin: 0, fontFamily: "'Inter', sans-serif" }}>
                  We typically respond to all inquiries within 24 hours during business days.
                </p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default ContactUs;