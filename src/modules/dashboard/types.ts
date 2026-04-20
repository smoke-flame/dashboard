import type { CoinInterval } from "@shared/types";

interface IDashboardService {
    getBTCHistory: (interval: CoinInterval) => Promise<IHistoryItem>;
    getBTCRate: () => Promise<IRate>;
}

interface IHistoryItem {
    circulatingSupply: number,
    priceUsd: string,
    time: number,
    date: string
}

interface IRate {
    id: string,
    symbol: string,
    currencySymbol: string,
    rateUsd: string,
    type: string,
}

interface ITradeContract {
    btc: number,
    usd: number,
}

interface ITradeHistory {
    type: TRANSACTION_TYPE
    time: string,
    btcValue: number,
    usdValue: number,
}


enum TRANSACTION_TYPE {
    BUY = 'buy',
    SELL = 'sell'
}
export { TRANSACTION_TYPE }

export type { IDashboardService, IHistoryItem, ITradeContract, IRate, ITradeHistory }
