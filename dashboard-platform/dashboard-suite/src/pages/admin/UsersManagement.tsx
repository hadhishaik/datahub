import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsers, freezeUser, unfreezeUser } from '../../services/user.service';
import DataTable from '../../components/ui/DataTable';
import Modal from '../../components/ui/Modal';
import { RootState } from '../../store';

const UsersManagement: React.FC = () => {
    const dispatch = useDispatch();
    const users = useSelector((state: RootState) => state.users.data);
    const loading = useSelector((state: RootState) => state.users.loading);
    const [selectedUser, setSelectedUser] = React.useState(null);
    const [modalOpen, setModalOpen] = React.useState(false);
    const [actionType, setActionType] = React.useState('');

    useEffect(() => {
        dispatch(fetchUsers());
    }, [dispatch]);

    const handleFreeze = (userId: string) => {
        setSelectedUser(userId);
        setActionType('freeze');
        setModalOpen(true);
    };

    const handleUnfreeze = (userId: string) => {
        setSelectedUser(userId);
        setActionType('unfreeze');
        setModalOpen(true);
    };

    const confirmAction = () => {
        if (actionType === 'freeze') {
            dispatch(freezeUser(selectedUser));
        } else if (actionType === 'unfreeze') {
            dispatch(unfreezeUser(selectedUser));
        }
        setModalOpen(false);
        setSelectedUser(null);
        setActionType('');
    };

    const columns = [
        { title: 'User ID', field: 'id' },
        { title: 'Name', field: 'name' },
        { title: 'Email', field: 'email' },
        { title: 'Status', field: 'status' },
        {
            title: 'Actions',
            render: (rowData: any) => (
                <div>
                    {rowData.status === 'active' ? (
                        <button onClick={() => handleFreeze(rowData.id)}>Freeze</button>
                    ) : (
                        <button onClick={() => handleUnfreeze(rowData.id)}>Unfreeze</button>
                    )}
                </div>
            ),
        },
    ];

    return (
        <div>
            <h1>Users Management</h1>
            {loading ? (
                <p>Loading...</p>
            ) : (
                <DataTable data={users} columns={columns} />
            )}
            <Modal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                onConfirm={confirmAction}
                title={actionType === 'freeze' ? 'Freeze User' : 'Unfreeze User'}
                message={`Are you sure you want to ${actionType} this user?`}
            />
        </div>
    );
};

export default UsersManagement;