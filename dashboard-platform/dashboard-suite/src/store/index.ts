import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import usersReducer from './slices/usersSlice';
import monitoringReducer from './slices/monitoringSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    users: usersReducer,
    monitoring: monitoringReducer,
  },
});

export default store;