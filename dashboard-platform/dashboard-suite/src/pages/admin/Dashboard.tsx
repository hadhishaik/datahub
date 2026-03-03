import React from 'react';
import { Header } from '../../components/ui/Header';
import { Sidebar } from '../../components/ui/Sidebar';
import { Card } from '../../components/ui/Card';
import { DataTable } from '../../components/ui/DataTable';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';

const Dashboard: React.FC = () => {
    const monitoringData = useSelector((state: RootState) => state.monitoring.data);
    const userCount = useSelector((state: RootState) => state.users.count);
    const emergencyRequests = useSelector((state: RootState) => state.monitoring.emergencyRequests);

    return (
        <div className="admin-dashboard">
            <Header />
            <div className="dashboard-content">
                <Sidebar />
                <main>
                    <h1>Admin Dashboard</h1>
                    <div className="dashboard-cards">
                        <Card title="Total Users" value={userCount} />
                        <Card title="Emergency Requests" value={emergencyRequests.length} />
                    </div>
                    <h2>System Monitoring</h2>
                    <DataTable data={monitoringData} />
                </main>
            </div>
        </div>
    );
};

export default Dashboard;