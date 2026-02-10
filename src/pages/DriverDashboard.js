
import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Tabs, Tab, Form, InputGroup, Alert, Button } from 'react-bootstrap';
import { Search, CheckCircle, X } from 'lucide-react';
import { supabase } from '../lib/supabaseClient'; 
import { calculatePrice } from '../utils/pricingAlgo';

import ParkingCard from '../components/driver/ParkingCard';
import ActiveSessionCard from '../components/driver/ActiveSessionCard';

import 'bootstrap/dist/css/bootstrap.min.css';

function DriverDashboard() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all'); 
  const [activeTab, setActiveTab] = useState('available');
  const [parkingSpots, setParkingSpots] = useState([]);
  const [loading, setLoading] = useState(true);

  // --- SIMPLE RECEIPT STATE ---
  const [lastReceipt, setLastReceipt] = useState(null);

  // --- ACTIVE SESSIONS STATE ---
  // Demo session with real-time start and calculated expiry (1 hour from now)
  const [localSessions, setLocalSessions] = useState([
    {
      sessionId: 'S001',
      location: 'Main Street, Downtown',
      spotId: 'A-12',
      startTime: new Date().toISOString(), // Real-time start
      expiryTime: new Date(Date.now() + 60 * 60 * 1000).toISOString(), // 1 hour from now
      price: 5
    }
  ]);

  // 1. FETCH DATA
  const fetchRealSpots = async () => {
    try {
      const { data, error } = await supabase.from('parking_spots').select('*');
      if (error) throw error;
      if (data) {
        const formattedData = data.map(spot => ({
          id: spot.id,
          spotId: spot.spot_name || `Spot-${spot.id}`,
          location: spot.location || "City Zone",
          type: spot.type || "lot",
          isOccupied: spot.status === true, 
          price: calculatePrice(10, data), 
          distance: spot.distance || Math.floor(Math.random() * 500) + 100,
          isFavorite: false,
          rating: 4.5
        }));
        setParkingSpots(formattedData);
      }
    } catch (err) {
      console.error("Error loading spots:", err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRealSpots();
    const subscription = supabase
      .channel('parking-updates')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'parking_spots' }, () => {
        fetchRealSpots();
      })
      .subscribe();
    return () => { supabase.removeChannel(subscription); };
  }, []);


  // --- HANDLERS ---

  // EXTEND
  const handleExtend = (sessionId) => {
    const updatedSessions = localSessions.map(session => {
      if (session.sessionId === sessionId) {
        const newExpiry = new Date(new Date(session.expiryTime).getTime() + 60 * 60 * 1000).toISOString();
        return { ...session, expiryTime: newExpiry };
      }
      return session;
    });
    setLocalSessions(updatedSessions);
    alert('✅ Session extended by 1 hour!');
  };

  // CHECKOUT
  const handleCheckOut = async (session) => {
    const start = new Date(session.startTime);
    const end = new Date();
    const durationHrs = Math.max(1, Math.ceil((end - start) / (1000 * 60 * 60))); 
    const totalCost = (durationHrs * session.price).toFixed(2);

    // Mark spot as available again
    const bookedSpot = parkingSpots.find(s => s.spotId === session.spotId);
    if (bookedSpot) {
      const { error } = await supabase
        .from('parking_spots')
        .update({ status: false }) 
        .eq('id', bookedSpot.id);

      if (!error) {
        setParkingSpots(prev => prev.map(s => 
          s.id === bookedSpot.id ? { ...s, isOccupied: false } : s
        ));
      }
    }

    setLastReceipt({
      spotId: session.spotId,
      cost: totalCost,
      duration: durationHrs
    });

    setLocalSessions(prev => prev.filter(s => s.sessionId !== session.sessionId));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // BOOK - Creates new session with real-time start and calculated expiry
  const handleBook = async (spot) => {
    const { error } = await supabase
      .from('parking_spots')
      .update({ status: true }) 
      .eq('id', spot.id);

    if (error) {
      alert("Error: " + error.message);
    } else {
      // Update local parkingSpots to mark as occupied
      setParkingSpots(prev => prev.map(s => 
        s.id === spot.id ? { ...s, isOccupied: true } : s
      ));

      // Create new session with real-time start and 1-hour expiry
      const newSession = {
        sessionId: `S${Date.now()}`,
        location: spot.location,
        spotId: spot.spotId,
        startTime: new Date().toISOString(), // Real-time start
        expiryTime: new Date(Date.now() + 60 * 60 * 1000).toISOString(), // 1 hour from now
        price: spot.price
      };
      
      setLocalSessions(prev => [...prev, newSession]);
      setActiveTab('active'); // Switch to active sessions tab
      alert("Spot booked! Check 'Active Sessions'.");
    }
  };

  const filteredSpots = parkingSpots.filter(spot => {
    const matchesSearch = spot.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          spot.spotId.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterType === 'all' || spot.type === filterType;
    const isAvailable = !spot.isOccupied; // Only show available spots
    return matchesSearch && matchesFilter && isAvailable;
  });

  return (
    <div style={{ 
      background: 'linear-gradient(180deg, #0f172a 0%, #1e293b 100%)',
      minHeight: '100vh',
      color: 'white',
      paddingBottom: '40px'
    }}>
      <Container className="pt-4">
        {/* Header */}
        <div className="mb-4">
          <h2 style={{ fontFamily: "sans-serif", fontWeight: '900', color: '#00f2ff' }}>
            Driver Dashboard
          </h2>
          <p style={{ color: '#94a3b8' }}>Manage your parking sessions</p>
        </div>

        {/* RECEIPT ALERT */}
        {lastReceipt && (
          <Alert variant="success" className="mb-4 border-0 shadow-lg" style={{ background: 'rgba(16, 185, 129, 0.2)', color: '#fff' }}>
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h4 className="alert-heading fw-bold d-flex align-items-center">
                  <CheckCircle className="me-2" /> Payment Successful
                </h4>
                <p className="mb-0">
                  You paid <strong>${lastReceipt.cost}</strong> for <strong>{lastReceipt.duration} hours</strong> at {lastReceipt.spotId}.
                </p>
              </div>
              <Button variant="outline-light" size="sm" onClick={() => setLastReceipt(null)}>
                <X size={20} /> Close
              </Button>
            </div>
          </Alert>
        )}

        <Tabs activeKey={activeTab} onSelect={(k) => setActiveTab(k)} className="mb-4">
          
          {/* Active Sessions Tab */}
          <Tab eventKey="active" title={`Active Sessions (${localSessions.length})`}>
            <Row className="g-4 mt-2">
              {localSessions.length > 0 ? (
                localSessions.map(session => (
                  <Col xs={12} md={6} lg={4} key={session.sessionId}>
                    <ActiveSessionCard 
                      {...session} 
                      onExtend={() => handleExtend(session.sessionId)}
                      onCheckOut={() => handleCheckOut(session)}
                    />
                  </Col>
                ))
              ) : (
                 <Col xs={12}>
                   <div className="text-center py-5" style={{ 
                     border: '1px dashed rgba(0,242,255,0.3)', 
                     borderRadius: '12px', 
                     background: 'rgba(15,23,42,0.5)' 
                   }}>
                     <p className="text-muted m-0">No active parking sessions.</p>
                   </div>
                 </Col>
              )}
            </Row>
          </Tab>

          {/* Available Parking Tab */}
          <Tab eventKey="available" title="Find Parking">
            <Row className="mb-4 mt-3">
              <Col xs={12} md={8}>
                <InputGroup>
                  <InputGroup.Text><Search size={18} /></InputGroup.Text>
                  <Form.Control
                    type="text"
                    placeholder="Search location..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </InputGroup>
              </Col>
              <Col xs={12} md={4}>
                <Form.Select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
                  <option value="all">All Types</option>
                  <option value="street">Street</option>
                  <option value="mall">Mall</option>
                  <option value="lot">Lot</option>
                </Form.Select>
              </Col>
            </Row>

            <Row className="g-4">
              {loading ? (
                <p className="text-center">Loading live spots...</p>
              ) : filteredSpots.length > 0 ? (
                filteredSpots.map(spot => (
                  <Col xs={12} md={6} lg={4} key={spot.id}>
                    <ParkingCard
                      {...spot}
                      onBook={() => handleBook(spot)}
                      onToggleFavorite={() => {}}
                      onNavigate={() => alert(`Navigating to ${spot.location}`)}
                    />
                  </Col>
                ))
              ) : (
                <div className="text-center py-5 text-muted">
                  No parking spots found.
                </div>
              )}
            </Row>
          </Tab>
        </Tabs>

      </Container>
    </div>
  );
}

export default DriverDashboard;