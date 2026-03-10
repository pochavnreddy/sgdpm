import React from 'react';

interface TopBarProps {
    username?: string;
    alertText?: string;
    onAlertClose?: () => void;
    onCreatePatient?: () => void;
    onLogout?: () => void;
}

const TopBar: React.FC<TopBarProps> = ({
    username     = 'Adriana',
    alertText    = 'Global notification that you can close',
    onAlertClose,
    onCreatePatient,
    onLogout,
}) => {
    return (
        <div className="topbar-container">
            <div className="topbar-left">
                <div className="topbar-welcome">Welcome back, {username}</div>
                <div className="topbar-alert">
                    <span>{alertText}</span>
                    <i
                        className="fa-solid fa-xmark"
                        style={{ cursor: 'pointer' }}
                        onClick={onAlertClose}
                        aria-label="Close notification"
                    />
                </div>
            </div>

            <div className="topbar-right">
                <div className="topbar-btn" onClick={onCreatePatient} role="button" tabIndex={0}>
                    Create New Patient
                </div>

                <div className="topbar-actions">
                    <div className="topbar-icon">
                        <i className="fa-regular fa-bell" aria-label="Notifications" />
                        <div className="topbar-badge" />
                    </div>
                    <div 
                        className="topbar-icon"
                        onClick={onLogout}
                        role="button"
                        tabIndex={0}
                        style={{ cursor: onLogout ? 'pointer' : 'default' }}
                        aria-label="User profile"
                    >
                        <i className="fa-solid fa-user" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TopBar;
