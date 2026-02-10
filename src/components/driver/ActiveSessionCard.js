import React, { useState, useEffect } from 'react';
import { Card, Button, ProgressBar } from 'react-bootstrap';
import { MapPin, Clock, AlertCircle } from 'lucide-react';
import 'bootstrap/dist/css/bootstrap.min.css';

function ActiveSessionCard({ 
  sessionId,
  location,
  spotId,
  startTime,
  expiryTime,
  price,
  onExtend,
  onCheckOut
}) {
  const [timeRemaining, setTimeRemaining] = useState('');
  const [progressPercentage, setProgressPercentage] = useState(100);
  const [isExpiringSoon, setIsExpiringSoon] = useState(false);

  useEffect(() => {
    const updateTimer = () => {
      const now = new Date();
      const expiry = new Date(expiryTime);
      const diff = expiry - now;

      if (diff <= 0) {
        setTimeRemaining('EXPIRED');
        setProgressPercentage(0);
        return;
      }

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      
      setTimeRemaining(`${hours}h ${minutes}m`);
      
      // Calculate progress bar
      const start = new Date(startTime);
      const total = expiry - start;
      const elapsed = now - start;
      const percent = Math.max(0, ((total - elapsed) / total) * 100);
      setProgressPercentage(percent);

      // Check if expiring in 15 minutes
      setIsExpiringSoon(diff <= 15 * 60 * 1000);
    };

    updateTimer();
    const interval = setInterval(updateTimer, 60000); // Update every minute

    return () => clearInterval(interval);
  }, [startTime, expiryTime]);

  const glassCardStyle = {
    background: 'rgba(15, 23, 42, 0.8)',
    backdropFilter: 'blur(10px)',
    border: isExpiringSoon ? '2px solid #ef4444' : '1px solid rgba(0, 242, 255, 0.4)',
    borderRadius: '12px',
    color: 'white',
    boxShadow: isExpiringSoon ? '0 0 20px rgba(239, 68, 68, 0.3)' : 'none'
  };

  return (
    <Card style={glassCardStyle}>
      <Card.Body className="p-3">
        {/* Header */}
        <div className="d-flex justify-content-between align-items-start mb-3">
          <div>
            <h5 style={{ fontFamily: "'Orbitron', sans-serif", color: '#00f2ff', marginBottom: '5px' }}>
              Spot {spotId}
            </h5>
            <div className="d-flex align-items-center" style={{ fontSize: '0.85rem' }}>
              <MapPin size={14} color="#94a3b8" className="me-1" />
              <span style={{ color: '#cbd5e1' }}>{location}</span>
            </div>
          </div>
          {isExpiringSoon && (
            <div style={{ background: 'rgba(239, 68, 68, 0.2)', padding: '5px 10px', borderRadius: '6px', border: '1px solid #ef4444' }}>
              <AlertCircle size={16} color="#ef4444" />
            </div>
          )}
        </div>

        {/* Time Remaining */}
        <div className="mb-3">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Time Remaining</span>
            <span style={{ fontSize: '1.2rem', fontWeight: 'bold', color: isExpiringSoon ? '#ef4444' : '#00f2ff', fontFamily: "'JetBrains Mono', monospace" }}>
              {timeRemaining}
            </span>
          </div>
          <ProgressBar 
            now={progressPercentage} 
            variant={isExpiringSoon ? 'danger' : 'info'}
            style={{ height: '8px', background: 'rgba(255, 255, 255, 0.1)' }}
          />
        </div>

        {/* Details */}
        <div className="mb-3" style={{ fontSize: '0.85rem' }}>
          <div className="d-flex justify-content-between mb-1">
            <span style={{ color: '#94a3b8' }}>Started</span>
            <span style={{ color: '#cbd5e1' }}>{new Date(startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
          </div>
          <div className="d-flex justify-content-between mb-1">
            <span style={{ color: '#94a3b8' }}>Expires</span>
            <span style={{ color: '#cbd5e1' }}>{new Date(expiryTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
          </div>
          <div className="d-flex justify-content-between">
            <span style={{ color: '#94a3b8' }}>Rate</span>
            <span style={{ color: '#00f2ff' }}>${price}/hr</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="d-flex gap-2">
          <Button 
            variant="outline-light" 
            size="sm" 
            className="flex-grow-1" 
            onClick={onExtend} 
            style={{ borderColor: 'rgba(0, 242, 255, 0.5)', color: '#00f2ff' }}
          >
            <Clock size={14} className="me-1" /> Extend
          </Button>
          <Button variant="danger" size="sm" onClick={onCheckOut}>
            Check Out
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default ActiveSessionCard;