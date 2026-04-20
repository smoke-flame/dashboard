import { combineReducers } from '@reduxjs/toolkit';
import { dashboardReducer } from '@modules/dashboard';

const rootReducer = combineReducers({
    dashboard: dashboardReducer,
});

export default rootReducer;
