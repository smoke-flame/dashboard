import React, { FC, FormEvent } from 'react';
import {  useForm } from "react-hook-form";
import { Button, Input } from "@components/UI";
import type { ITradeContract } from "../types.ts";
import { TRANSACTION_TYPE } from "../types.ts";

interface IProps {
    onSubmit: (type: TRANSACTION_TYPE, data: ITradeContract) => void;
    rate: number
}
const Form:FC<IProps> = ({ onSubmit, rate }) => {

    const {
        register,
        handleSubmit,
        watch,
        setValue,
    } = useForm<ITradeContract>();
    const watcher = watch();

    const updateBTC = (event: FormEvent<HTMLInputElement>) => {
        const btcValue = Number(event.currentTarget.value) / rate;
        setValue('btc', btcValue)
    }
    const updateUSD = (event: FormEvent<HTMLInputElement>) => {
        const usdValue = (Number(event.currentTarget.value) * rate).toFixed(2);
        setValue('usd', usdValue)
    }

    return (
        <form>
            <Input onInput={updateBTC} label="USD" wrapperClassName="mb-3" {...register("usd")} />
            <Input onInput={updateUSD} label="BTC" wrapperClassName="mb-6" {...register("btc")} />
            <div className="flex items-center gap-6">
                <Button disabled={!watcher.usd || !watcher.btc} className="w-full" onClick={handleSubmit(onSubmit.bind(null, TRANSACTION_TYPE.BUY))}>Buy</Button>
                <Button disabled={!watcher.usd || !watcher.btc} className="w-full" onClick={handleSubmit(onSubmit.bind(null, TRANSACTION_TYPE.SELL))}>Sell</Button>
            </div>
        </form>
    );
};

export default Form;
