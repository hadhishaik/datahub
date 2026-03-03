import React from 'react';
import { Header } from '../../components/ui/Header';
import { Sidebar } from '../../components/ui/Sidebar';
import { Card } from '../../components/ui/Card';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';

const Dashboard: React.FC = () => {
    const user = useSelector((state: RootState) => state.auth.user);
    const userActivity = useSelector((state: RootState) => state.monitoring.activity);

    return (
        <div className="dashboard">
            <Header />
            <div className="dashboard-content">
                <Sidebar />
                <main>
                    <h1>Welcome, {user?.name}</h1>
                    <section className="overview">
                        <Card title="Account Overview">
                            <p>Email: {user?.email}</p>
                            <p>Account Status: {user?.status}</p>
                        </Card>
                        <Card title="Recent Activity">
                            <ul>
                                {userActivity.map((activity, index) => (
                                    <li key={index}>{activity.description} - {activity.date}</li>
                                ))}
                            </ul>
                        </Card>
                    </section>
                </main>
            </div>
        </div>
    );
};

export default Dashboard;