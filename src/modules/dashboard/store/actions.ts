import { format } from "date-fns";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { localStorageKeys, localStorageService } from "@shared/utils/localStorage";
import type { CoinInterval } from "@shared/types";
import DashboardService from '../service'
import { setBtcRate, exchangeCurrency, setHistory } from "./reducer.ts";
import type { ITradeContract, ITradeHistory } from "../types.ts";
import { TRANSACTION_TYPE } from "../types.ts";


const GET_RATES= 'get_rates'
const GET_HISTORY= 'get_history'
const SELL_BTC= 'sell_btc'

const loadBTCRate = createAsyncThunk(
    GET_RATES,
    async (_, { rejectWithValue, dispatch }) => {
        try {
            const rate = await DashboardService.getBTCRate();
            dispatch(setBtcRate(Number(rate.rateUsd)));
        } catch (e) {
            return rejectWithValue(e);
        }
    },
);

const loadBTCHistory = createAsyncThunk(GET_HISTORY, async (interval: CoinInterval, { rejectWithValue, dispatch }) => {
    try {
        const history = await DashboardService.getBTCHistory(interval)
        dispatch(setHistory(history));
    } catch (e) {
        return rejectWithValue(e);
    }
});

const exchangeCurrencyAction = createAsyncThunk(SELL_BTC, async (payload: {data: ITradeContract, type:TRANSACTION_TYPE}, { rejectWithValue, dispatch }) => {
    try {
        const historyRecord: ITradeHistory = {
            type: payload.type,
            time: format(Date.now(), 'HH:mm:ss'),
            btcValue: payload.data.btc,
            usdValue: payload.data.usd,
        }
        const history = localStorageService.get<string>(localStorageKeys.EXCHANGE_HISTORY) ?? [];
        history.push(historyRecord);
        localStorageService.set<string>(localStorageKeys.EXCHANGE_HISTORY, history);
        dispatch(exchangeCurrency(historyRecord))
    } catch (e) {
        return rejectWithValue(e);
    }
});

export {
    loadBTCRate,
    loadBTCHistory,
    exchangeCurrencyAction
}



