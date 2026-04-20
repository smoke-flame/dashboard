import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { IHistoryItem } from "../types.ts";
import { localStorageKeys, localStorageService } from "../../../shared/utils/localStorage";


interface IState {
    usdBalance: number;
    btcBalance: number;
    btcRate: number;
    pricesHistory: IHistoryItem[];
}
const initialState: IState = {
    usdBalance: 0,
    btcBalance: 0,
    btcRate: 0,
    pricesHistory: []
};

export const dashboardSlice = createSlice({
	name: 'dashboard',
	initialState,
	reducers: {
        setHistory(state, { payload }: PayloadAction<IHistoryItem[]>) {
            state.pricesHistory = payload;
        },
        setUsdBalance(state, { payload }: PayloadAction<number>) {
            state.usdBalance = payload;
            localStorageService.set<string>(localStorageKeys.USD_BALANCE, payload)
        },
        setBtcBalance(state, { payload }: PayloadAction<number>) {
            state.btcBalance = payload;
            localStorageService.set<string>(localStorageKeys.BTC_BALANCE, payload)

        },
        setBtcRate(state, { payload }: PayloadAction<number>) {
            state.btcRate = payload;
        },
	},
	extraReducers: builder => {
	},
});

export const {
    setHistory,
    setUsdBalance,
    setBtcBalance,
    setBtcRate
} = dashboardSlice.actions;

export default dashboardSlice.reducer;
