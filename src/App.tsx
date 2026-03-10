import React, { useState, useCallback, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import Modal from './components/Modal';
import PatientDetailsModal from './components/PatientDetailsModal';
import Login from './components/Login';
import Tasks from './pages/Tasks';
import ShoeOrderPage from './pages/ShoeOrderPage';
import type { PageKey } from './types';

import './styles/variables.css';
import './styles/global.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/login.css';
import './styles/shoe-order.css';

/* =====================================================
   PLACEHOLDER PAGES
   Swap these out as you build each real page component.
   ===================================================== */
const Placeholder: React.FC<{ title: string }> = ({ title }) => (
    <div style={{ padding: 40, textAlign: 'center', color: '#103E52' }}>
        <h2>{title}</h2>
        <p style={{ marginTop: 12, color: '#888' }}>This page is coming soon.</p>
    </div>
);

/* =====================================================
   APP
   ===================================================== */
const App: React.FC = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [activeNav,    setActiveNav]    = useState<PageKey>('patient-nav');
    const [modalOpen,    setModalOpen]    = useState(false);
    const [sidebarOpen,  setSidebarOpen]  = useState(false);
    const [alertVisible, setAlertVisible] = useState(true);

    // Check if user is already logged in (from localStorage)
    useEffect(() => {
        const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
        setIsLoggedIn(loggedIn);
    }, []);

    const handleLoginSuccess = () => {
        setIsLoggedIn(true);
    };

    const handleLogout = () => {
        localStorage.removeItem('isLoggedIn');
        setIsLoggedIn(false);
    };

    const openModal  = useCallback(() => setModalOpen(true),  []);
    const closeModal = useCallback(() => setModalOpen(false), []);

    /* Render the active content page */
    const renderPage = () => {
        switch (activeNav) {
            case 'patient-nav':
                return <Tasks onRowClick={openModal} onActionClick={openModal} />;
            case 'equipment-nav':   return <Placeholder title="All Orders" />;
            case 'orders-nav':      return <Placeholder title="Reorder List" />;
            case 'inventory-nav':   return <Placeholder title="Confirm Arrival" />;
            case 'fitter-nav':      return <Placeholder title="Return Shoes" />;
            case 'reports-nav':     return <Placeholder title="Payroll" />;
            default:                return null;
        }
    };

    return (
        <>
            {!isLoggedIn ? (
                <Login onLoginSuccess={handleLoginSuccess} />
            ) : (
                <>
                    {/* Mobile hamburger */}
                    <button
                        className="hamburger"
                        aria-label="Toggle navigation"
                        onClick={() => setSidebarOpen(o => !o)}
                    >
                        <i className="fas fa-navicon" />
                    </button>

                    <div className="app-layout">

                        {/* Sidebar */}
                        <div className={`sidebar-wrapper${sidebarOpen ? ' open' : ''}`}>
                            <Sidebar
                                activeNav={activeNav}
                                onNavClick={(id) => {
                                    setActiveNav(id);
                                    setSidebarOpen(false);
                                }}
                            />
                        </div>

                        {/* Main */}
                        <div className="main">
                            <TopBar
                                alertText={alertVisible ? 'Global notification that you can close' : undefined}
                                onAlertClose={() => setAlertVisible(false)}
                                onCreatePatient={openModal}
                                onLogout={handleLogout}
                            />
                            <div className="main-scroll">
                                {renderPage()}
                            </div>
                        </div>
                    </div>

                    {/* Modal */}
                    <Modal isOpen={modalOpen} onClose={closeModal} title="Patient Details">
                        <PatientDetailsModal onClose={closeModal} />
                    </Modal>
                </>
            )}
        </>
    );
};

export default App;
