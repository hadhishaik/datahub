import React, { useState, useEffect } from 'react';
import { fetchEmergencyRequests, submitEmergencyRequest } from '../../services/user.service';
import DataTable from '../../components/ui/DataTable';
import Modal from '../../components/ui/Modal';

const Requests = () => {
    const [requests, setRequests] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newRequest, setNewRequest] = useState('');

    useEffect(() => {
        const loadRequests = async () => {
            const data = await fetchEmergencyRequests();
            setRequests(data);
        };
        loadRequests();
    }, []);

    const handleSubmit = async () => {
        await submitEmergencyRequest(newRequest);
        setNewRequest('');
        setIsModalOpen(false);
        const data = await fetchEmergencyRequests();
        setRequests(data);
    };

    return (
        <div>
            <h1>Emergency Requests</h1>
            <button onClick={() => setIsModalOpen(true)}>Submit New Request</button>
            <DataTable data={requests} />
            {isModalOpen && (
                <Modal onClose={() => setIsModalOpen(false)}>
                    <h2>New Emergency Request</h2>
                    <textarea
                        value={newRequest}
                        onChange={(e) => setNewRequest(e.target.value)}
                        placeholder="Describe your emergency request"
                    />
                    <button onClick={handleSubmit}>Submit</button>
                </Modal>
            )}
        </div>
    );
};

export default Requests;