import React from 'react';
import { Card, Button, Badge } from 'react-bootstrap';
// ADDED 'Heart' here to fix the error
import { MapPin, DollarSign, Star, Navigation, Car, Heart } from 'lucide-react';
import 'bootstrap/dist/css/bootstrap.min.css';

function ParkingCard({ 
  spotId, 
  location,
  type, 
  isOccupied, 
  price, 
  distance,
  isFavorite,
  rating,
  onBook,
  onToggleFavorite,
  onNavigate
}) {
  const glassCardStyle = {
    background: 'rgba(15, 23, 42, 0.7)',
    backdropFilter: 'blur(10px)',
    border: isOccupied ? '1px solid rgba(220, 53, 69, 0.4)' : '1px solid rgba(0, 242, 255, 0.4)',
    borderRadius: '12px',
    color: 'white',
    transition: 'all 0.3s ease',
    position: 'relative',
    overflow: 'hidden'
  };

  const typeColors = {
    street: '#3b82f6',
    mall: '#8b5cf6',
    lot: '#10b981'
  };

  const typeIcons = {
    street: '🛣️',
    mall: '🏬',
    lot: '🅿️'
  };

  return (
    <Card 
      style={glassCardStyle}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-5px)';
        e.currentTarget.style.boxShadow = '0 8px 25px rgba(0, 242, 255, 0.3)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&family=Orbitron:wght@400;700;900&family=Inter:wght@400;500;600;700&display=swap');
        `}
      </style>

      {/* Top Badge */}
      <div style={{ 
        position: 'absolute', 
        top: '10px', 
        right: '10px',
        display: 'flex',
        gap: '5px',
        zIndex: 2
      }}>
        <Badge 
          bg={isOccupied ? 'danger' : 'success'}
          style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.75rem' }}
        >
          {isOccupied ? 'Occupied' : 'Available'}
        </Badge>
        {isFavorite && (
          <Badge bg="warning" style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.75rem' }}>
            ⭐ Favorite
          </Badge>
        )}
      </div>

      <Card.Body className="p-3">
        {/* Type Icon & Title */}
        <div className="d-flex align-items-center mb-2">
          <span style={{ fontSize: '1.5rem', marginRight: '10px' }}>
            {typeIcons[type]}
          </span>
          <div>
            <Card.Title 
              className="mb-0" 
              style={{ 
                fontFamily: "'Orbitron', sans-serif", 
                fontSize: '1.1rem',
                fontWeight: '700',
                color: '#00f2ff'
              }}
            >
              Spot {spotId}
            </Card.Title>
            <small style={{ 
              color: typeColors[type], 
              fontFamily: "'Inter', sans-serif",
              textTransform: 'capitalize',
              fontWeight: '600'
            }}>
              {type} Parking
            </small>
          </div>
        </div>

        {/* Location */}
        <div className="d-flex align-items-start mb-2" style={{ fontSize: '0.85rem' }}>
          <MapPin size={14} color="#94a3b8" className="me-2 mt-1" style={{ flexShrink: 0 }} />
          <span style={{ color: '#cbd5e1', fontFamily: "'Inter', sans-serif" }}>
            {location}
          </span>
        </div>

        {/* Distance & Rating */}
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div className="d-flex align-items-center" style={{ fontSize: '0.8rem' }}>
            <Navigation size={14} color="#00f2ff" className="me-1" />
            <span style={{ color: '#94a3b8', fontFamily: "'Inter', sans-serif" }}>
              {distance} km away
            </span>
          </div>
          {rating && (
            <div className="d-flex align-items-center" style={{ fontSize: '0.8rem' }}>
              <Star size={14} color="#fbbf24" fill="#fbbf24" className="me-1" />
              <span style={{ color: '#fbbf24', fontFamily: "'Inter', sans-serif", fontWeight: '600' }}>
                {rating}
              </span>
            </div>
          )}
        </div>

        {/* Price */}
        <div 
          className="mb-3 p-2 text-center" 
          style={{ 
            background: 'rgba(0, 242, 255, 0.1)',
            borderRadius: '8px',
            border: '1px solid rgba(0, 242, 255, 0.3)'
          }}
        >
          <div className="d-flex align-items-center justify-content-center">
            <DollarSign size={18} color="#00f2ff" />
            <span style={{ 
              fontSize: '1.3rem', 
              fontWeight: 'bold',
              color: '#00f2ff',
              fontFamily: "'JetBrains Mono', monospace"
            }}>
              {price}
            </span>
            <span style={{ 
              fontSize: '0.9rem', 
              color: '#94a3b8',
              marginLeft: '4px',
              fontFamily: "'Inter', sans-serif"
            }}>
              /hr
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="d-flex gap-2">
          {!isOccupied ? (
            <Button 
              variant="primary"
              className="flex-grow-1"
              onClick={onBook}
              style={{
                background: 'linear-gradient(135deg, #00f2ff 0%, #0ea5e9 100%)',
                border: 'none',
                fontWeight: '600',
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.9rem'
              }}
            >
              <Car size={16} className="me-2" />
              Book Now
            </Button>
          ) : (
            <Button 
              variant="secondary"
              className="flex-grow-1"
              disabled
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.9rem'
              }}
            >
              Not Available
            </Button>
          )}
          
          <Button
            variant="outline-light"
            onClick={onToggleFavorite}
            style={{ 
              borderColor: isFavorite ? '#fbbf24' : 'rgba(255, 255, 255, 0.3)',
              color: isFavorite ? '#fbbf24' : 'white'
            }}
          >
            {/* FIXED: Heart is now defined */}
            <Heart size={16} fill={isFavorite ? '#fbbf24' : 'none'} />
          </Button>
          
          <Button
            variant="outline-light"
            onClick={onNavigate}
            style={{ borderColor: 'rgba(0, 242, 255, 0.5)' }}
          >
            <Navigation size={16} />
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default ParkingCard;