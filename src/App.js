import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

// Component Imports
import AppNavbar from './components/common/AppNavbar';
import LandingPage from './pages/LandingPage';
import RoleSelection from './pages/RoleSelection';
import DriverDashboard from './pages/DriverDashboard';
import WardenPanel from './pages/WardenPanel';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  const [userRole, setUserRole] = useState(null);
  const [currentPage, setCurrentPage] = useState('landing');

  // 1. Universal Navigation Helper
  const handleNavigate = (page) => {
    setCurrentPage(page);
  };

  // 2. Login Handler
  const handleLogin = (role) => {
    setUserRole(role);
    setCurrentPage(role); 
  };

  // 3. Logout Handler
  const handleLogout = () => {
    setUserRole(null);
    setCurrentPage('landing');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage onNavigate={handleNavigate} />;
      case 'roleSelection':
        return <RoleSelection onLogin={handleLogin} onBack={() => handleNavigate('landing')} />;
      case 'driver':
        return <DriverDashboard />;
      case 'warden':
        return <WardenPanel />;
      case 'admin':
        return <AdminDashboard />;
      default:
        return <LandingPage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="App" style={{ backgroundColor: '#0f172a', minHeight: '100vh' }}>
      {/* Navbar Logic: Show if logged in AND not on landing page */}
      {userRole && currentPage !== 'landing' && (
        <AppNavbar 
          userRole={userRole} 
          currentPage={currentPage}
          onNavigate={handleNavigate} // We pass 'onNavigate', NOT 'setCurrentPage'
          onLogout={handleLogout} 
        />
      )}
      
      {renderPage()}
    </div>
  );
}

export default App;



// import React from 'react';
// import { Navbar, Container, Nav, Button } from 'react-bootstrap';
// import { 
//   Home, Shield, LayoutDashboard, LogOut 
// } from 'lucide-react';
// import 'bootstrap/dist/css/bootstrap.min.css';

// function AppNavbar({ userRole, currentPage, setCurrentPage, onLogout }) {
  
//   // Simple link style
//   const linkStyle = (pageName) => ({
//     color: currentPage === pageName ? '#00f2ff' : '#94a3b8',
//     fontWeight: currentPage === pageName ? '600' : '400',
//     cursor: 'pointer',
//     transition: 'color 0.2s ease'
//   });

//   return (
//     <Navbar 
//       variant="dark" 
//       expand="lg" 
//       sticky="top"
//       className="py-3"
//       style={{
//         background: 'rgba(15, 23, 42, 0.95)', 
//         backdropFilter: 'blur(10px)',         
//         borderBottom: '1px solid rgba(0, 242, 255, 0.3)', 
//         fontFamily: "'Inter', sans-serif",
//         zIndex: 1050 
//       }}
//     >
//       <Container>
//         {/* Brand Name */}
//         <Navbar.Brand 
//           onClick={() => setCurrentPage(userRole)} 
//           style={{ 
//             fontFamily: "'Orbitron', sans-serif",
//             fontSize: '1.4rem',
//             fontWeight: 'bold',
//             background: 'linear-gradient(135deg, #ffffff 0%, #00f2ff 100%)',
//             WebkitBackgroundClip: 'text',
//             WebkitTextFillColor: 'transparent',
//             cursor: 'pointer'
//           }}
//         >
//           Smart City Hub
//         </Navbar.Brand>

//         <Navbar.Toggle aria-controls="navbar-nav" />
        
//         <Navbar.Collapse id="navbar-nav">
//           <Nav className="ms-auto d-flex align-items-center gap-3">
            
//             {/* DRIVER LINK */}
//             {userRole === 'driver' && (
//               <Nav.Link onClick={() => setCurrentPage('driver')} style={linkStyle('driver')}>
//                 <Home size={18} className="me-2" />
//                 Dashboard
//               </Nav.Link>
//             )}

//             {/* WARDEN LINK */}
//             {userRole === 'warden' && (
//               <Nav.Link onClick={() => setCurrentPage('warden')} style={linkStyle('warden')}>
//                 <Shield size={18} className="me-2" />
//                 Panel Home
//               </Nav.Link>
//             )}

//             {/* ADMIN LINK */}
//             {userRole === 'admin' && (
//               <Nav.Link onClick={() => setCurrentPage('admin')} style={linkStyle('admin')}>
//                 <LayoutDashboard size={18} className="me-2" />
//                 Overview
//               </Nav.Link>
//             )}

//             {/* LOGOUT BUTTON */}
//             <Button
//               variant="outline-danger"
//               size="sm"
//               className="d-flex align-items-center ms-3"
//               onClick={onLogout}
//               style={{ fontWeight: '600', borderRadius: '20px', padding: '6px 16px' }}
//             >
//               <LogOut size={16} className="me-2" />
//               Logout
//             </Button>

//           </Nav>
//         </Navbar.Collapse>
//       </Container>
//     </Navbar>
//   );
// }

// export default AppNavbar;