import React, { useEffect } from 'react';
import {  useForm } from "react-hook-form";
import { Button, Input } from "@components/UI";
import type { ITradeContract } from "../types.ts";
import { TRANSACTION_TYPE } from "../types.ts";

const Form = () => {

    const {
        register,
        handleSubmit,
        watch,
    } = useForm<ITradeContract>();
    const watcher = watch();
    const onSubmit = (type: TRANSACTION_TYPE, data: ITradeContract) => {
        if(type === TRANSACTION_TYPE.SELL) {
            console.log('sell')
            return
        }
        console.log('buy')
    }

    useEffect(() => {
        if(!watcher.btc) return
        console.log('calc usd')
    }, [watcher.btc]);

    useEffect(() => {
        if(!watcher.usd) return
        console.log('calc btc')
    }, [watcher.usd]);

    return (
        <form>
            <Input label="BTC" wrapperClassName="mb-3" {...register("btc")} />
            <Input label="USD" wrapperClassName="mb-6" {...register("usd")} />
            <div className="flex items-center gap-6">
                <Button className="w-full" onClick={handleSubmit(onSubmit.bind(null, TRANSACTION_TYPE.BUY))}>Buy</Button>
                <Button className="w-full" onClick={handleSubmit(onSubmit.bind(null, TRANSACTION_TYPE.SELL))}>Sell</Button>
            </div>
        </form>
    );
};

export default Form;
