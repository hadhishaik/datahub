import React from 'react';
import { Link } from 'react-router-dom';
import './Sidebar.css'; // Assuming you have a CSS file for styling

const Sidebar = () => {
    return (
        <div className="sidebar">
            <h2>Dashboard</h2>
            <ul>
                <li>
                    <Link to="/admin/dashboard">Admin Dashboard</Link>
                </li>
                <li>
                    <Link to="/admin/users">Users Management</Link>
                </li>
                <li>
                    <Link to="/admin/monitoring">Monitoring</Link>
                </li>
                <li>
                    <Link to="/admin/emergency-requests">Emergency Requests</Link>
                </li>
                <li>
                    <Link to="/admin/file-management">File Management</Link>
                </li>
                <li>
                    <Link to="/admin/security">Security</Link>
                </li>
                <li>
                    <Link to="/user/dashboard">User Dashboard</Link>
                </li>
                <li>
                    <Link to="/user/profile">Profile</Link>
                </li>
                <li>
                    <Link to="/user/requests">Requests</Link>
                </li>
                <li>
                    <Link to="/user/files">Files</Link>
                </li>
                <li>
                    <Link to="/nominee/dashboard">Nominee Dashboard</Link>
                </li>
                <li>
                    <Link to="/nominee/profile">Nomination Profile</Link>
                </li>
                <li>
                    <Link to="/nominee/emergency-requests">Emergency Requests</Link>
                </li>
                <li>
                    <Link to="/nominee/files">Files</Link>
                </li>
            </ul>
        </div>
    );
};

export default Sidebar;