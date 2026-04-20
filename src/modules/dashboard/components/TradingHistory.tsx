import React, { FC } from 'react';
import type { ITradeHistory } from "../types.ts";
import { TRANSACTION_TYPE } from "../types.ts";

interface IProps {
    history: ITradeHistory[]
}
const TradingHistory:FC<IProps> = ({history}) => {
    console.log(history)
    if(!history?.length) return <></>
    return (
        <ul className="flex flex-col items-center bg-list rounded-md p-4 mt-4">
            {history.map(item => (
                <li key={item.time} className="flex items-center justify-between w-full text-xs md:text-sm">
                    <span className="capitalize">{item.type}</span>
                    <b className="font-semibold">
                        {item.type === TRANSACTION_TYPE.BUY ? '+' : '-'  } {item.btcValue.toFixed(4)} BTC /
                        {item.type === TRANSACTION_TYPE.BUY ? '-' : '+'  }{item.usdValue} $
                    </b>
                    <span>{item.time}</span>
                </li>
            ))}
        </ul>
    );
};

export default TradingHistory;
