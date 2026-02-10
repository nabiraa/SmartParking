import React from 'react';
import { Container, Row, Col, Card, ProgressBar, Button, Table, Badge } from 'react-bootstrap';
import { 
  LayoutDashboard, TrendingUp, AlertTriangle, 
  Download, FileText, DollarSign, MapPin, Clock, 
  Activity, PieChart
} from 'lucide-react';
import 'bootstrap/dist/css/bootstrap.min.css';

const AdminDashboard = () => {
  // --- MOCK DATA ---
  // We define this INSIDE the component so it's always available
  const revenueData = [40, 65, 55, 80, 45, 90, 100, 75, 60, 85, 95, 70]; 
  
  const facilityPerformance = [
    { name: 'Central Mall L1', occupancy: 92, revenue: '$4,200', status: 'Critical' },
    { name: 'Main St. Zone A', occupancy: 78, revenue: '$1,850', status: 'High' },
    { name: 'Airport Long-Term', occupancy: 45, revenue: '$8,900', status: 'Normal' },
    { name: 'Tech Park South', occupancy: 60, revenue: '$2,100', status: 'Normal' },
  ];

  const violationsByType = [
    { type: 'Overstay', count: 145, color: 'warning' },
    { type: 'Illegal Parking', count: 89, color: 'danger' },
    { type: 'Unpaid Ticket', count: 34, color: 'info' },
  ];

  // --- STYLES (Cyberpunk Theme) ---
  const dashboardStyle = {
    background: 'linear-gradient(180deg, #0f172a 0%, #1e293b 100%)',
    minHeight: '100vh',
    color: 'white',
    paddingBottom: '40px'
  };

  const glassCardStyle = {
    background: 'rgba(15, 23, 42, 0.7)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(0, 242, 255, 0.2)',
    borderRadius: '16px',
    color: 'white',
    boxShadow: '0 4px 30px rgba(0, 0, 0, 0.2)',
    height: '100%'
  };

  const neonText = {
    color: '#00f2ff',
    textShadow: '0 0 10px rgba(0, 242, 255, 0.5)',
    fontFamily: "'Orbitron', sans-serif"
  };

  return (
    <div style={dashboardStyle}>
      {/* CSS Injections for Graph Animations */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&family=Orbitron:wght@400;700;900&family=Inter:wght@400;500;600;700&display=swap');
          
          .table-dark-transparent { 
            --bs-table-bg: transparent; 
            --bs-table-color: #cbd5e1; 
            border-color: rgba(255,255,255,0.1); 
          }
          
          /* ANIMATION FOR GRAPH BARS */
          @keyframes growBar {
            from { height: 0; opacity: 0; }
            to { opacity: 1; }
          }
          
          .bar-graph-col { 
            animation: growBar 1s ease-out forwards;
            transition: all 0.3s ease;
          }
          
          .bar-graph-col:hover { 
            filter: brightness(1.3);
            transform: scaleY(1.05);
            box-shadow: 0 0 20px #00f2ff;
          }
        `}
      </style>

      <Container className="pt-4">
        
        {/* HEADER */}
        <div className="d-flex justify-content-between align-items-center mb-5">
          <div>
            <h2 className="fw-bold mb-1" style={{ ...neonText, fontSize: '2rem' }}>
              <LayoutDashboard className="me-3 mb-1" />
              City Command Center
            </h2>
            <p className="text-muted m-0" style={{ fontFamily: "'Inter', sans-serif" }}>
              Real-time analytics across 5 Zones • 25,000 Spaces
            </p>
          </div>
          <div className="d-flex gap-2">
            <Button variant="outline-info" size="sm" className="d-flex align-items-center">
              <Download size={16} className="me-2" /> Export CSV
            </Button>
            <Button variant="outline-light" size="sm" className="d-flex align-items-center">
              <FileText size={16} className="me-2" /> Report
            </Button>
          </div>
        </div>
        
        {/* ROW 1: TOP STATS */}
        <Row className="g-4 mb-4">
          <Col md={3}>
            <Card style={glassCardStyle}>
              <Card.Body>
                <div className="d-flex justify-content-between mb-2">
                  <h6 className="text-muted text-uppercase" style={{ fontSize: '0.8rem' }}>Total Revenue</h6>
                  <DollarSign size={18} color="#10b981" />
                </div>
                <h3 className="fw-bold" style={{ color: '#10b981', fontFamily: "'JetBrains Mono', monospace" }}>
                  $12,450
                </h3>
                <small className="text-success">↑ 12% vs yesterday</small>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3}>
            <Card style={glassCardStyle}>
              <Card.Body>
                <div className="d-flex justify-content-between mb-2">
                  <h6 className="text-muted text-uppercase" style={{ fontSize: '0.8rem' }}>Occupancy Rate</h6>
                  <Activity size={18} color="#00f2ff" />
                </div>
                <h3 className="fw-bold" style={{ color: '#00f2ff', fontFamily: "'JetBrains Mono', monospace" }}>
                  87%
                </h3>
                <ProgressBar now={87} variant="info" style={{ height: '6px', backgroundColor: 'rgba(0, 242, 255, 0.1)' }} />
                <small className="text-info mt-2 d-block">Peak demand currently</small>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3}>
            <Card style={glassCardStyle}>
              <Card.Body>
                <div className="d-flex justify-content-between mb-2">
                  <h6 className="text-muted text-uppercase" style={{ fontSize: '0.8rem' }}>Active Violations</h6>
                  <AlertTriangle size={18} color="#ef4444" />
                </div>
                <h3 className="fw-bold" style={{ color: '#ef4444', fontFamily: "'JetBrains Mono', monospace" }}>
                  42
                </h3>
                <small className="text-danger">↑ 5 new alerts</small>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3}>
            <Card style={glassCardStyle}>
              <Card.Body>
                <div className="d-flex justify-content-between mb-2">
                  <h6 className="text-muted text-uppercase" style={{ fontSize: '0.8rem' }}>Avg Duration</h6>
                  <Clock size={18} color="#f59e0b" />
                </div>
                <h3 className="fw-bold" style={{ color: '#f59e0b', fontFamily: "'JetBrains Mono', monospace" }}>
                  2h 15m
                </h3>
                <small className="text-warning">↓ 10m vs avg</small>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* ROW 2: THE GRAPH & PIE CHART */}
        <Row className="g-4 mb-4">
          
          {/* --- FIXED GRAPH SECTION --- */}
          <Col lg={8}>
            <Card style={glassCardStyle}>
              <Card.Header className="bg-transparent border-bottom border-secondary py-3 d-flex justify-content-between align-items-center">
                <h6 className="m-0 fw-bold" style={{ color: '#00f2ff' }}>
                  <TrendingUp size={18} className="me-2" />
                  Hourly Revenue (24h)
                </h6>
                <Badge bg="dark" className="border border-info text-info">Live Data</Badge>
              </Card.Header>
              <Card.Body>
                {/* We use 'align-items-end' to push bars to the bottom.
                   We set a FIXED height of 250px so the bars have room to grow.
                */}
                <div className="d-flex align-items-end justify-content-between px-3" style={{ height: '250px', width: '100%' }}>
                  {revenueData.map((val, idx) => (
                    <div key={idx} className="d-flex flex-column align-items-center" style={{ width: '6%', height: '100%', justifyContent: 'flex-end' }}>
                      {/* BAR */}
                      <div 
                        className="bar-graph-col w-100 rounded-top"
                        style={{ 
                          height: `${val}%`, 
                          // FIXED: Solid gradient so it is visible!
                          background: 'linear-gradient(180deg, #00f2ff 0%, rgba(0, 242, 255, 0.2) 100%)',
                          boxShadow: '0 0 10px rgba(0, 242, 255, 0.3)',
                          minHeight: '4px' // Ensures 0 values are still visible as a line
                        }}
                      ></div>
                      {/* LABEL */}
                      <span className="text-secondary mt-2" style={{ fontSize: '0.7rem' }}>{idx * 2}h</span>
                    </div>
                  ))}
                </div>
              </Card.Body>
            </Card>
          </Col>

          {/* Violation Stats */}
          <Col lg={4}>
            <Card style={glassCardStyle}>
              <Card.Header className="bg-transparent border-bottom border-secondary py-3">
                <h6 className="m-0 fw-bold" style={{ color: '#ef4444' }}>
                  <PieChart size={18} className="me-2" />
                  Enforcement Stats
                </h6>
              </Card.Header>
              <Card.Body>
                {violationsByType.map((v, i) => (
                  <div key={i} className="mb-4">
                    <div className="d-flex justify-content-between mb-1">
                      <span className="text-light">{v.type}</span>
                      <span className="fw-bold" style={{ fontFamily: "'JetBrains Mono'" }}>{v.count}</span>
                    </div>
                    <ProgressBar 
                      now={(v.count / 200) * 100} 
                      variant={v.color} 
                      style={{ height: '8px', backgroundColor: 'rgba(255,255,255,0.1)' }} 
                    />
                  </div>
                ))}
                
                <div className="mt-4 pt-3 border-top border-secondary row text-center">
                  <Col>
                    <h5 className="mb-0 fw-bold">94%</h5>
                    <small className="text-muted" style={{ fontSize: '0.7rem' }}>Collection Rate</small>
                  </Col>
                  <Col>
                    <h5 className="mb-0 fw-bold">12</h5>
                    <small className="text-muted" style={{ fontSize: '0.7rem' }}>Repeat Offenders</small>
                  </Col>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* ROW 3: TABLES */}
        <Row>
          <Col xs={12}>
            <Card style={glassCardStyle}>
              <Card.Header className="bg-transparent border-bottom border-secondary py-3">
                <h6 className="m-0 fw-bold" style={{ color: '#f59e0b' }}>
                  <MapPin size={18} className="me-2" />
                  Facility Performance
                </h6>
              </Card.Header>
              <Card.Body className="p-0">
                <Table responsive className="table-dark-transparent mb-0 align-middle">
                  <thead style={{ background: 'rgba(0,0,0,0.2)' }}>
                    <tr>
                      <th className="ps-4 py-3">Facility Name</th>
                      <th>Occupancy Rate</th>
                      <th>Revenue (Daily)</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {facilityPerformance.map((fac, idx) => (
                      <tr key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                        <td className="ps-4 fw-bold">{fac.name}</td>
                        <td style={{ width: '30%' }}>
                          <div className="d-flex align-items-center">
                            <span className="me-3" style={{ width: '35px' }}>{fac.occupancy}%</span>
                            <ProgressBar 
                              now={fac.occupancy} 
                              variant={fac.occupancy > 90 ? 'danger' : fac.occupancy > 70 ? 'warning' : 'success'} 
                              style={{ height: '6px', width: '100%', backgroundColor: 'rgba(255,255,255,0.1)' }} 
                            />
                          </div>
                        </td>
                        <td style={{ fontFamily: "'JetBrains Mono'" }}>{fac.revenue}</td>
                        <td>
                          <Badge 
                            bg={fac.status === 'Critical' ? 'danger' : fac.status === 'High' ? 'warning' : 'success'}
                            className="px-3 py-2 rounded-pill"
                          >
                            {fac.status}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </Col>
        </Row>

      </Container>
    </div>
  );
};

export default AdminDashboard;