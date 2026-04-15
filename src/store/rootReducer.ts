import { combineReducers } from '@reduxjs/toolkit';
import { dashboardReducer } from '@modules/dashboard';

const rootReducer = combineReducers({
	payment: dashboardReducer,
});

export default rootReducer;
