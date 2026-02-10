import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Navbar } from 'react-bootstrap';
import { Zap, Eye, DollarSign, Star, Cpu, Wifi, Shield, Globe, Mail } from 'lucide-react';
import 'bootstrap/dist/css/bootstrap.min.css';

function LandingPage({ onNavigate }) {
  const cardHoverStyle = {
    transition: 'all 0.3s ease',
    cursor: 'pointer'
  };

  const glassCardStyle = {
    background: 'rgba(15, 23, 42, 0.7)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(0, 242, 255, 0.3)',
    borderRadius: '16px',
    color: 'white',
    ...cardHoverStyle
  };

  // Slot machine counter effect
  const useSlotCounter = (end, duration = 2000) => {
    const [count, setCount] = useState(0);
    const [isAnimating, setIsAnimating] = useState(true);

    useEffect(() => {
      let startTime;
      let animationFrame;

      const animate = (currentTime) => {
        if (!startTime) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / duration, 1);
        
        // Create slot machine effect with random jumps
        if (progress < 0.9) {
          setCount(Math.floor(Math.random() * end * 1.5));
        } else {
          setCount(Math.floor(progress * end));
        }

        if (progress < 1) {
          animationFrame = requestAnimationFrame(animate);
        } else {
          setCount(end);
          setIsAnimating(false);
        }
      };

      animationFrame = requestAnimationFrame(animate);
      return () => cancelAnimationFrame(animationFrame);
    }, [end, duration]);

    return { count, isAnimating };
  };

  // Stats with slot machine counters
  const StatCard = ({ number, label, sublabel }) => {
    const numericValue = parseInt(number.replace(/[^0-9]/g, ''));
    const { count, isAnimating } = useSlotCounter(numericValue);
    const suffix = number.includes('+') ? '+' : '';
    
    return (
      <Col xs={12} sm={6} md={3}>
        <Card 
          className="text-center p-4"
          style={{
            ...glassCardStyle,
            height: '100%'
          }}
        >
          <Card.Body>
            <div 
              className="fw-bold mb-2" 
              style={{ 
                color: '#00f2ff', 
                fontSize: '2.5rem',
                fontFamily: "'JetBrains Mono', monospace",
                letterSpacing: '2px',
                textShadow: isAnimating ? '0 0 10px rgba(0, 242, 255, 0.8)' : 'none',
                transition: 'text-shadow 0.3s ease'
              }}
            >
              {count.toLocaleString()}{suffix}
            </div>
            <div className="fs-6 fw-bold mb-1" style={{ fontFamily: "'Orbitron', sans-serif" }}>
              {label}
            </div>
            <div style={{ color: '#94a3b8', fontSize: '0.85rem', fontFamily: "'Inter', sans-serif" }}>
              {sublabel}
            </div>
          </Card.Body>
        </Card>
      </Col>
    );
  };

  const stats = [
    { number: '500+', label: 'Parking Facilities', sublabel: 'Malls, Streets, Lots' },
    { number: '25000+', label: 'Smart Spaces', sublabel: 'IoT-Enabled' },
    { number: '10000+', label: 'Daily Sessions', sublabel: 'Active Users' },
    { number: '5', label: 'Pricing Zones', sublabel: 'Dynamic AI Pricing' }
  ];

  const features = [
    {
      icon: <Zap size={36} color="#00f2ff" />,
      title: 'Real-time Availability',
      description: 'Live updates on parking spots across the entire city grid.'
    },
    {
      icon: <Eye size={36} color="#00f2ff" />,
      title: 'AI Violation Detection',
      description: 'Computer vision detects unauthorized parking in real-time.'
    },
    {
      icon: <DollarSign size={36} color="#00f2ff" />,
      title: 'Dynamic Pricing',
      description: 'AI-optimized rates based on demand, time, and location.'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Daily Commuter',
      text: 'Saved me 20 minutes every morning! No more circling blocks.',
      rating: 5
    },
    {
      name: 'Marcus Johnson',
      role: 'Uber Driver',
      text: 'Game changer for rideshare. I always find spots near pickups.',
      rating: 5
    },
    {
      name: 'Emily Rodriguez',
      role: 'Business Owner',
      text: 'Our customers love the ease. Increased foot traffic by 30%.',
      rating: 5
    }
  ];

  const floatingIconStyle = (delay) => ({
    animation: `float 3s ease-in-out ${delay}s infinite`,
    opacity: 0.6
  });

  return (
    <div style={{ 
      background: 'linear-gradient(180deg, #0f172a 0%, #1e293b 100%)',
      minHeight: '100vh',
      color: 'white',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Google Fonts */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&family=Orbitron:wght@400;700;900&family=Inter:wght@400;500;600;700&display=swap');
          
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
          }
        `}
      </style>

      {/* Custom Header */}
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
            variant="outline-light"
            style={{
              borderColor: '#00f2ff',
              color: '#00f2ff',
              fontWeight: '600',
              fontFamily: "'Inter', sans-serif",
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 20px',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#00f2ff';
              e.currentTarget.style.color = '#0f172a';
              e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 242, 255, 0.5)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = '#00f2ff';
              e.currentTarget.style.boxShadow = 'none';
            }}
            onClick={() => onNavigate('contact')}
          >
            <Mail size={18} />
            Contact Us
          </Button>
        </Container>
      </Navbar>

      {/* Hero Section */}
      <Container fluid className="py-5" style={{ 
        minHeight: 'calc(100vh - 70px)',
        display: 'flex',
        alignItems: 'center',
        background: 'radial-gradient(circle at top right, rgba(0, 242, 255, 0.1), transparent)',
        position: 'relative'
      }}>
        <Container>
          <Row className="align-items-center">
            {/* Left Side - Text Content */}
            <Col xs={12} lg={6} className="mb-5 mb-lg-0">
              <div style={{ position: 'relative', zIndex: 2 }}>
                <h1 
                  className="fw-bold mb-4" 
                  style={{ 
                    background: 'linear-gradient(135deg, #ffffff 0%, #00f2ff 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    fontSize: 'clamp(2.5rem, 6vw, 4rem)',
                    lineHeight: '1.2',
                    fontFamily: "'Orbitron', sans-serif",
                    fontWeight: '900'
                  }}
                >
                  The Future of Urban Mobility
                </h1>
                
                <h3 
                  className="mb-4" 
                  style={{ 
                    fontSize: 'clamp(1.2rem, 2.5vw, 1.6rem)',
                    color: '#00f2ff',
                    fontWeight: '600',
                    fontFamily: "'Inter', sans-serif"
                  }}
                >
                  AI-Powered Parking & Traffic Management
                </h3>
                
                <p 
                  className="mb-4" 
                  style={{ 
                    fontSize: 'clamp(1rem, 1.5vw, 1.1rem)',
                    color: '#cbd5e1',
                    lineHeight: '1.8',
                    maxWidth: '600px',
                    fontFamily: "'Inter', sans-serif"
                  }}
                >
                  Welcome to the next generation of smart city infrastructure. Our intelligent 
                  parking ecosystem leverages cutting-edge AI, IoT sensors, and real-time data 
                  analytics to eliminate the frustration of finding parking.
                </p>
                
                <p 
                  className="mb-5" 
                  style={{ 
                    fontSize: 'clamp(0.95rem, 1.3vw, 1.05rem)',
                    color: '#94a3b8',
                    lineHeight: '1.7',
                    maxWidth: '600px',
                    fontFamily: "'Inter', sans-serif"
                  }}
                >
                  Whether you're a daily commuter, parking enforcement officer, or city administrator, 
                  our platform transforms how cities manage their most valuable urban asset: space.
                </p>

                <Button 
                  size="lg"
                  style={{
                    background: 'linear-gradient(135deg, #00f2ff 0%, #0ea5e9 100%)',
                    border: 'none',
                    padding: '15px 40px',
                    fontSize: '1.1rem',
                    fontWeight: 'bold',
                    borderRadius: '12px',
                    boxShadow: '0 0 30px rgba(0, 242, 255, 0.4)',
                    transition: 'all 0.3s ease',
                    fontFamily: "'Inter', sans-serif"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-3px)';
                    e.currentTarget.style.boxShadow = '0 0 40px rgba(0, 242, 255, 0.6)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 0 30px rgba(0, 242, 255, 0.4)';
                  }}
                  onClick={() => onNavigate('roleSelection')}
                >
                  Get Started →
                </Button>
              </div>
            </Col>

            {/* Right Side - Futuristic Icons */}
            <Col xs={12} lg={6}>
              <div style={{ 
                position: 'relative', 
                height: '500px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {/* Central Glow */}
                <div style={{
                  position: 'absolute',
                  width: '300px',
                  height: '300px',
                  background: 'radial-gradient(circle, rgba(0, 242, 255, 0.3), transparent)',
                  borderRadius: '50%',
                  filter: 'blur(40px)'
                }} />

                {/* Floating Icons */}
                <div style={{ position: 'absolute', top: '10%', left: '20%', ...floatingIconStyle(0) }}>
                  <Cpu size={60} color="#00f2ff" strokeWidth={1.5} />
                </div>
                
                <div style={{ position: 'absolute', top: '30%', right: '10%', ...floatingIconStyle(0.5) }}>
                  <Wifi size={70} color="#00f2ff" strokeWidth={1.5} />
                </div>
                
                <div style={{ position: 'absolute', bottom: '30%', left: '10%', ...floatingIconStyle(1) }}>
                  <Shield size={65} color="#00f2ff" strokeWidth={1.5} />
                </div>
                
                <div style={{ position: 'absolute', bottom: '10%', right: '20%', ...floatingIconStyle(1.5) }}>
                  <Globe size={75} color="#00f2ff" strokeWidth={1.5} />
                </div>

                {/* Center Icon */}
                <div style={{ 
                  position: 'relative', 
                  zIndex: 2,
                  background: 'rgba(0, 242, 255, 0.1)',
                  borderRadius: '50%',
                  padding: '30px',
                  border: '2px solid rgba(0, 242, 255, 0.5)'
                }}>
                  <Zap size={80} color="#00f2ff" strokeWidth={2} />
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </Container>

      {/* Live City Stats */}
      <Container fluid className="py-5" style={{ 
        background: 'linear-gradient(180deg, rgba(0, 242, 255, 0.05) 0%, transparent 100%)'
      }}>
        <Container>
          <h2 
            className="text-center fw-bold mb-5" 
            style={{ 
              color: '#00f2ff', 
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontFamily: "'Orbitron', sans-serif",
              fontWeight: '900'
            }}
          >
            Live City Stats
          </h2>
          <Row className="g-4">
            {stats.map((stat, index) => (
              <StatCard key={index} {...stat} />
            ))}
          </Row>
        </Container>
      </Container>

      {/* About the Tech */}
      <Container className="py-5">
        <h2 
          className="text-center fw-bold mb-5" 
          style={{ 
            color: '#00f2ff', 
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontFamily: "'Orbitron', sans-serif",
            fontWeight: '900'
          }}
        >
          Powered by Advanced AI
        </h2>
        <Row className="g-4">
          {features.map((feature, index) => (
            <Col xs={12} md={4} key={index}>
              <Card 
                className="text-center p-4"
                style={{
                  ...glassCardStyle,
                  height: '100%'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#00f2ff';
                  e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 242, 255, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(0, 242, 255, 0.3)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <Card.Body>
                  <div className="mb-3">{feature.icon}</div>
                  <Card.Title 
                    className="fs-5 mb-3"
                    style={{ fontFamily: "'Orbitron', sans-serif", fontWeight: '700' }}
                  >
                    {feature.title}
                  </Card.Title>
                  <Card.Text style={{ color: '#cbd5e1', fontSize: '0.95rem', fontFamily: "'Inter', sans-serif" }}>
                    {feature.description}
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      {/* User Reviews */}
      <Container fluid className="py-5" style={{ 
        background: 'linear-gradient(180deg, transparent 0%, rgba(0, 242, 255, 0.05) 100%)'
      }}>
        <Container>
          <h2 
            className="text-center fw-bold mb-5" 
            style={{ 
              color: '#00f2ff', 
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontFamily: "'Orbitron', sans-serif",
              fontWeight: '900'
            }}
          >
            What Users Say
          </h2>
          <Row className="g-4">
            {testimonials.map((testimonial, index) => (
              <Col xs={12} md={4} key={index}>
                <Card 
                  className="p-4"
                  style={{
                    ...glassCardStyle,
                    height: '100%'
                  }}
                >
                  <Card.Body>
                    <div className="mb-3">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star 
                          key={i} 
                          size={18} 
                          fill="#00f2ff" 
                          color="#00f2ff"
                          style={{ marginRight: '4px' }}
                        />
                      ))}
                    </div>
                    <Card.Text 
                      className="mb-4 fs-6" 
                      style={{ fontStyle: 'italic', color: '#e2e8f0', fontFamily: "'Inter', sans-serif" }}
                    >
                      "{testimonial.text}"
                    </Card.Text>
                    <div 
                      className="fw-bold" 
                      style={{ fontSize: '0.95rem', fontFamily: "'Inter', sans-serif" }}
                    >
                      {testimonial.name}
                    </div>
                    <div style={{ color: '#94a3b8', fontSize: '0.85rem', fontFamily: "'Inter', sans-serif" }}>
                      {testimonial.role}
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </Container>

      {/* Footer */}
      <Container fluid className="py-4 text-center" style={{ 
        borderTop: '1px solid rgba(0, 242, 255, 0.2)',
        background: '#0f172a'
      }}>
        <Container>
          <p className="mb-2" style={{ color: '#94a3b8', fontSize: '0.9rem', fontFamily: "'Inter', sans-serif" }}>
            © 2026 Smart City Hub. All rights reserved.
          </p>
          <div>
            <a href="#privacy" className="me-3" style={{ color: '#00f2ff', textDecoration: 'none', fontSize: '0.9rem', fontFamily: "'Inter', sans-serif" }}>Privacy Policy</a>
            <a href="#terms" className="me-3" style={{ color: '#00f2ff', textDecoration: 'none', fontSize: '0.9rem', fontFamily: "'Inter', sans-serif" }}>Terms of Service</a>
            <a 
              href="#contact" 
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              style={{ color: '#00f2ff', textDecoration: 'none', fontSize: '0.9rem', fontFamily: "'Inter', sans-serif", cursor: 'pointer' }}
            >
              Contact Us
            </a>
          </div>
        </Container>
      </Container>
    </div>
  );
}

export default LandingPage;