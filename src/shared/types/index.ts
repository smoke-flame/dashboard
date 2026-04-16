import type { AxiosResponse } from "axios";
export type CoinInterval = 'm1' | 'm5' | 'm15' | 'm30' | 'h1' | 'h2' | 'h6' | 'h12' | 'd1'

interface IAPIResponse<T> {
    timestamp: number,
    data: T[]
}
export type APIResponse <T> = AxiosResponse<IAPIResponse<T>>
