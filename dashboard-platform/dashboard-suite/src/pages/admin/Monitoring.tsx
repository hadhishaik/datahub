import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMonitoringData } from '../../services/monitoring.service';
import { selectMonitoringData, selectLoading, selectError } from '../../store/slices/monitoringSlice';
import DataTable from '../../components/ui/DataTable';
import Loader from '../../components/ui/Loader';
import ErrorMessage from '../../components/ui/ErrorMessage';

const Monitoring = () => {
    const dispatch = useDispatch();
    const monitoringData = useSelector(selectMonitoringData);
    const loading = useSelector(selectLoading);
    const error = useSelector(selectError);

    useEffect(() => {
        dispatch(fetchMonitoringData());
    }, [dispatch]);

    if (loading) {
        return <Loader />;
    }

    if (error) {
        return <ErrorMessage message={error} />;
    }

    return (
        <div className="monitoring-container">
            <h1>System Monitoring</h1>
            <DataTable data={monitoringData} />
        </div>
    );
};

export default Monitoring;