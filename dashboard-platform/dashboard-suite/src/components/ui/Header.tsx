import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css'; // Assuming there's a CSS file for styling

const Header = () => {
    return (
        <header className="header">
            <div className="logo">
                <h1>Dashboard Suite</h1>
            </div>
            <nav className="navigation">
                <ul>
                    <li>
                        <Link to="/admin/dashboard">Admin Dashboard</Link>
                    </li>
                    <li>
                        <Link to="/user/dashboard">User Dashboard</Link>
                    </li>
                    <li>
                        <Link to="/nominee/dashboard">Nominee Dashboard</Link>
                    </li>
                </ul>
            </nav>
        </header>
    );
};

export default Header;