import type { CoinInterval } from "@shared/types";

interface IDashboardService {
    getBTCHistory: (interval: CoinInterval) => Promise<IHistoryItem>;
}

interface IHistoryItem {
    circulatingSupply: number,
    priceUsd: string,
    time: number,
    date: string
}

interface ITradeContract {
    btc: number,
    usd: number,
}

enum TRANSACTION_TYPE {
    BUY = 'buy',
    SELL = 'sell'
}
export { TRANSACTION_TYPE }

export type { IDashboardService, IHistoryItem, ITradeContract }
