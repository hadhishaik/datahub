import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import { Card } from '../../components/ui/Card';
import './NominationProfile.css';

const NominationProfile: React.FC = () => {
    const nominee = useSelector((state: RootState) => state.nominee);

    return (
        <div className="nomination-profile">
            <h1>Nomination Profile</h1>
            <Card title="Nominee Details">
                <p><strong>Name:</strong> {nominee.name}</p>
                <p><strong>Email:</strong> {nominee.email}</p>
                <p><strong>Status:</strong> {nominee.status}</p>
            </Card>
            <Card title="Nomination Status">
                <p>{nominee.statusMessage}</p>
            </Card>
        </div>
    );
};

export default NominationProfile;