import React from 'react';
import { Header } from '../../components/ui/Header';
import { Sidebar } from '../../components/ui/Sidebar';
import { Card } from '../../components/ui/Card';
import { DataTable } from '../../components/ui/DataTable';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';

const Dashboard: React.FC = () => {
    const nomineeData = useSelector((state: RootState) => state.nominee.data);
    const pendingRequests = useSelector((state: RootState) => state.nominee.pendingRequests);

    return (
        <div className="dashboard">
            <Header />
            <div className="dashboard-content">
                <Sidebar />
                <main>
                    <h1>Nominee Dashboard</h1>
                    <Card title="Pending Files">
                        <DataTable data={nomineeData} />
                    </Card>
                    <Card title="Emergency Requests">
                        <DataTable data={pendingRequests} />
                    </Card>
                </main>
            </div>
        </div>
    );
};

export default Dashboard;