import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface MonitoringState {
    systemMetrics: Record<string, any>;
    alerts: Array<string>;
    loading: boolean;
    error: string | null;
}

const initialState: MonitoringState = {
    systemMetrics: {},
    alerts: [],
    loading: false,
    error: null,
};

const monitoringSlice = createSlice({
    name: 'monitoring',
    initialState,
    reducers: {
        fetchMetricsStart(state) {
            state.loading = true;
            state.error = null;
        },
        fetchMetricsSuccess(state, action: PayloadAction<Record<string, any>>) {
            state.loading = false;
            state.systemMetrics = action.payload;
        },
        fetchMetricsFailure(state, action: PayloadAction<string>) {
            state.loading = false;
            state.error = action.payload;
        },
        addAlert(state, action: PayloadAction<string>) {
            state.alerts.push(action.payload);
        },
        clearAlerts(state) {
            state.alerts = [];
        },
    },
});

export const {
    fetchMetricsStart,
    fetchMetricsSuccess,
    fetchMetricsFailure,
    addAlert,
    clearAlerts,
} = monitoringSlice.actions;

export default monitoringSlice.reducer;