import type { FC, FormEvent } from 'react';
import { useForm } from "react-hook-form";
import { Button, Input } from "@components/UI";
import type { ITradeContract } from "../types.ts";
import { TRANSACTION_TYPE } from "../types.ts";

interface IProps {
    onSubmit: (type: TRANSACTION_TYPE, data: ITradeContract) => void;
    rate: number
}

const Form: FC<IProps> = ({ onSubmit, rate }) => {

    const {
        register,
        handleSubmit,
        watch,
        setValue,
    } = useForm<ITradeContract>();
    const { btc, usd } = watch();

    const updateBTC = (event: FormEvent<HTMLInputElement>) => {
        const btcValue = Number(event.currentTarget.value) / rate;
        setValue('btc', Number(btcValue))
    }
    const updateUSD = (event: FormEvent<HTMLInputElement>) => {
        const usdValue = (Number(event.currentTarget.value) * rate).toFixed(2);
        setValue('usd', Number(usdValue))
    }

    const handleFormSubmit = (type: TRANSACTION_TYPE, data: ITradeContract) => {
        onSubmit(type, {
            usd: Number(data.usd),
            btc: Number(data.btc),
        });
    }

    return (
        <form>
            <Input data-testid="USD" onInput={updateBTC} label="USD" wrapperClassName="mb-3" {...register("usd")} />
            <Input data-testid="BTC" onInput={updateUSD} label="BTC" wrapperClassName="mb-6" {...register("btc")} />
            <div className="flex items-center gap-6">
                <Button data-testid="buy" disabled={!usd || !btc} className="w-full"
                        onClick={handleSubmit(handleFormSubmit.bind(null, TRANSACTION_TYPE.BUY))}>Buy</Button>
                <Button data-testid="sell" disabled={!usd || !btc} className="w-full"
                        onClick={handleSubmit(handleFormSubmit.bind(null, TRANSACTION_TYPE.SELL))}>Sell</Button>
            </div>
        </form>
    );
};

export default Form;
