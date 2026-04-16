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

export type { IDashboardService, IHistoryItem }
