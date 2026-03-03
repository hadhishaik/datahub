import React, { useEffect, useState } from 'react';
import { fetchSecurityLogs } from '../../services/api';
import { DataTable } from '../../components/ui/DataTable';
import { Card } from '../../components/ui/Card';
import './Security.css';

const Security = () => {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const getLogs = async () => {
            try {
                const response = await fetchSecurityLogs();
                setLogs(response.data);
            } catch (err) {
                setError('Failed to fetch security logs');
            } finally {
                setLoading(false);
            }
        };

        getLogs();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <div className="security-container">
            <h1>Security Logs</h1>
            <Card>
                <DataTable data={logs} />
            </Card>
        </div>
    );
};

export default Security;