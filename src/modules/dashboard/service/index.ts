import type { IDashboardService, IHistoryItem, IRate } from "../types.ts";
import type { CoinInterval, APIResponse } from "@shared/types";
import { axiosInstance } from "@shared/libs";
import api from "@shared/constants/api.ts";

class DashboardService implements IDashboardService {
    public async getBTCHistory(interval: CoinInterval): Promise<IHistoryItem> {
        const ONE_DAY_MS = 86400000;
        const startDate = Date.now() - ONE_DAY_MS;
        const endDate = Date.now();
        const data = (await axiosInstance.get<APIResponse<IHistoryItem>>(`${api.getBTCHistory}?interval=${interval}&start=${startDate}&end=${endDate}`)).data.data;
        return data.map(item => ({...item, priceUsd: Number(item.priceUsd)}))
    }

    public async getBTCRate(): Promise<IRate> {
        const [rate] = (await axiosInstance.get<APIResponse<IRate[]>>(api.getBTCRate)).data.data;
        return rate;
    }
}

export default new DashboardService();
