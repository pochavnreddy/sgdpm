import React from 'react';
import { NAV_ITEMS } from '../types';
import type { PageKey } from '../types';

interface SidebarProps {
    activeNav: PageKey;
    onNavClick: (id: PageKey) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeNav, onNavClick }) => {
    return (
        <nav className="sidebar">
            <div className="logo">
                <img src="/assets/images/softgait-logo-full.png" alt="Softgait Logo" />
            </div>

            {NAV_ITEMS.map((item) => (
                <div
                    key={item.id}
                    className={`side-nav-item${activeNav === item.id ? ' active' : ''}`}
                    onClick={() => onNavClick(item.id as PageKey)}
                >
                    <div className="nav-wrapper">
                        <img
                            className="nav-select-bar"
                            src={item.selectBar}
                            alt=""
                            aria-hidden="true"
                        />
                        <img
                            className="nav-icon"
                            src={item.icon}
                            alt={item.label}
                        />
                        <span className="side-nav-items-label">{item.label}</span>
                    </div>
                </div>
            ))}
        </nav>
    );
};

export default Sidebar;
