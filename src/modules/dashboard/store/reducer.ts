import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { IHistoryItem, ITradeHistory } from "../types.ts";
import { localStorageKeys, localStorageService } from "@shared/utils/localStorage";
import { TRANSACTION_TYPE } from "../types.ts";
import { exchangeCurrencyAction } from "./actions.ts";


interface IState {
    usdBalance: number;
    btcBalance: number;
    btcRate: number;
    pricesHistory: IHistoryItem[];
    exchangeHistory: ITradeHistory[]
}
const initialState: IState = {
    usdBalance: 0,
    btcBalance: 0,
    btcRate: 0,
    pricesHistory: [],
    exchangeHistory: [],
};

export const dashboardSlice = createSlice({
	name: 'dashboard',
	initialState,
	reducers: {
        setHistory(state, { payload }: PayloadAction<IHistoryItem[]>) {
            state.pricesHistory = payload;
        },
        setUsdBalance(state, { payload }: PayloadAction<number>) {
            localStorageService.set<string>(localStorageKeys.USD_BALANCE, payload)
            state.usdBalance = Number(payload);
        },
        setBtcBalance(state, { payload }: PayloadAction<number>) {
            localStorageService.set<string>(localStorageKeys.BTC_BALANCE, payload)
            state.btcBalance = Number(payload);
        },
        setBtcRate(state, { payload }: PayloadAction<number>) {
            state.btcRate = payload;
        },
        setExchangeHistory(state, { payload }: PayloadAction<ITradeHistory[]>) {
            state.exchangeHistory = payload;
        },
        exchangeCurrency(state, { payload }: PayloadAction<ITradeHistory>) {
            if(payload.type === TRANSACTION_TYPE.SELL) {
                setUsdBalance(state.usdBalance += Number(payload.usdValue))
                setBtcBalance(state.btcBalance -= Number(payload.btcValue))
            } else {
                setUsdBalance(state.usdBalance -= Number(payload.usdValue))
                setBtcBalance(state.btcBalance += Number(payload.btcValue))
            }
            state.exchangeHistory = [...state.exchangeHistory, payload]
        },
	},
	extraReducers: builder => {
        builder.addCase(exchangeCurrencyAction.fulfilled, state => {
            localStorageService.set<string>(localStorageKeys.USD_BALANCE, state.usdBalance)
            localStorageService.set<string>(localStorageKeys.BTC_BALANCE, state.btcBalance)
        });
	},
});

export const {
    setHistory,
    setUsdBalance,
    setBtcBalance,
    setBtcRate,
    exchangeCurrency,
    setExchangeHistory
} = dashboardSlice.actions;

export default dashboardSlice.reducer;
