import { createSlice } from '@reduxjs/toolkit';


interface IState {

}
const initialState: IState = {

};

export const dashboardSlice = createSlice({
	name: 'dashboard',
	initialState,
	reducers: {
	},
	extraReducers: builder => {
	},
});

export const { } = dashboardSlice.actions;

export default dashboardSlice.reducer;
