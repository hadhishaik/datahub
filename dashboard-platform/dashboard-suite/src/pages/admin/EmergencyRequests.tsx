import React, { useEffect, useState } from 'react';
import { fetchEmergencyRequests, updateEmergencyRequestStatus } from '../../services/api';
import DataTable from '../../components/ui/DataTable';
import Modal from '../../components/ui/Modal';

const EmergencyRequests = () => {
    const [requests, setRequests] = useState([]);
    const [selectedRequest, setSelectedRequest] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        const loadRequests = async () => {
            const data = await fetchEmergencyRequests();
            setRequests(data);
        };
        loadRequests();
    }, []);

    const handleStatusChange = async (requestId, newStatus) => {
        await updateEmergencyRequestStatus(requestId, newStatus);
        setRequests(requests.map(req => req.id === requestId ? { ...req, status: newStatus } : req));
        setIsModalOpen(false);
    };

    const openModal = (request) => {
        setSelectedRequest(request);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setSelectedRequest(null);
        setIsModalOpen(false);
    };

    const columns = [
        { title: 'ID', field: 'id' },
        { title: 'Nominee', field: 'nomineeName' },
        { title: 'Request Type', field: 'requestType' },
        { title: 'Status', field: 'status' },
        { title: 'Actions', field: 'actions', render: (rowData) => (
            <button onClick={() => openModal(rowData)}>Manage</button>
        )}
        }
    ];

    return (
        <div>
            <h1>Emergency Requests</h1>
            <DataTable data={requests} columns={columns} />
            {isModalOpen && selectedRequest && (
                <Modal onClose={closeModal}>
                    <h2>Manage Request: {selectedRequest.id}</h2>
                    <p>Current Status: {selectedRequest.status}</p>
                    <button onClick={() => handleStatusChange(selectedRequest.id, 'Approved')}>Approve</button>
                    <button onClick={() => handleStatusChange(selectedRequest.id, 'Rejected')}>Reject</button>
                </Modal>
            )}
        </div>
    );
};

export default EmergencyRequests;