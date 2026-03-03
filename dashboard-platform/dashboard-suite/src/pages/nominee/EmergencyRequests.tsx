import React, { useEffect, useState } from 'react';
import { fetchEmergencyRequests, submitEmergencyRequest } from '../../services/api';
import { DataTable } from '../../components/ui/DataTable';
import { Modal } from '../../components/ui/Modal';
import { useAuth } from '../../hooks/useAuth';

const EmergencyRequests = () => {
    const [requests, setRequests] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newRequest, setNewRequest] = useState('');
    const { user } = useAuth();

    useEffect(() => {
        const loadRequests = async () => {
            const data = await fetchEmergencyRequests(user.id);
            setRequests(data);
        };
        loadRequests();
    }, [user.id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        await submitEmergencyRequest({ userId: user.id, request: newRequest });
        setNewRequest('');
        setIsModalOpen(false);
        // Reload requests after submission
        const data = await fetchEmergencyRequests(user.id);
        setRequests(data);
    };

    return (
        <div>
            <h1>Emergency Requests</h1>
            <button onClick={() => setIsModalOpen(true)}>Submit New Request</button>
            <DataTable data={requests} />
            {isModalOpen && (
                <Modal onClose={() => setIsModalOpen(false)}>
                    <form onSubmit={handleSubmit}>
                        <textarea
                            value={newRequest}
                            onChange={(e) => setNewRequest(e.target.value)}
                            placeholder="Describe your emergency request"
                            required
                        />
                        <button type="submit">Submit</button>
                    </form>
                </Modal>
            )}
        </div>
    );
};

export default EmergencyRequests;