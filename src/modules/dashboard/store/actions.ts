import { createAsyncThunk } from "@reduxjs/toolkit";
import DashboardService from '../service'
import { setBtcRate, setHistory } from "./reducer.ts";
import type { CoinInterval } from "@shared/types";


const GET_RATES= 'get_rates'
const GET_HISTORY= 'get_history'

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

export {
    loadBTCRate,
    loadBTCHistory,
}



