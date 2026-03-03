import axios from 'axios';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Define the initial state for monitoring
const initialState = {
    activities: [],
    alerts: [],
    loading: false,
    error: null,
};

// Async thunk for fetching monitoring data
export const fetchMonitoringData = createAsyncThunk(
    'monitoring/fetchMonitoringData',
    async () => {
        const response = await axios.get('/api/monitoring');
        return response.data;
    }
);

// Create a slice for monitoring
const monitoringSlice = createSlice({
    name: 'monitoring',
    initialState,
    reducers: {
        clearAlerts: (state) => {
            state.alerts = [];
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchMonitoringData.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchMonitoringData.fulfilled, (state, action) => {
                state.loading = false;
                state.activities = action.payload.activities;
                state.alerts = action.payload.alerts;
            })
            .addCase(fetchMonitoringData.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            });
    },
});

// Export actions and reducer
export const { clearAlerts } = monitoringSlice.actions;
export default monitoringSlice.reducer;