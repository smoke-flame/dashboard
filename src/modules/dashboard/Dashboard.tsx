import { useEffect, useRef, useState } from 'react';
import { Chart } from "@/components";
import { Button, Modal } from "@components/UI";
import Form from "./components/Form";
import { useAppDispatch, useAppSelector } from "@shared/hooks";
import { exchangeCurrencyAction, loadBTCHistory, loadBTCRate } from "./store/actions.ts";
import { config } from "@shared/constants/config.ts";
import { localStorageKeys, localStorageService } from "@shared/utils/localStorage";
import { setBtcBalance, setExchangeHistory, setUsdBalance } from "./store/reducer.ts";
import type { ITradeContract, ITradeHistory } from "./types.ts";
import { TRANSACTION_TYPE } from "./types.ts";
import { error, success } from "@shared/libs/toast";
import TradingHistory from "./components/TradingHistory.tsx";
import type { CoinInterval } from "@shared/types";

const Dashboard = () => {
    const dispatch = useAppDispatch();
    const timer = useRef<number | null>(null)
    const {
        pricesHistory: history,
        btcRate: rate,
        usdBalance,
        btcBalance,
        exchangeHistory
    } = useAppSelector(state => state.dashboard);
    const [showModal, setShowModal] = useState(false);
    const toggleModal = () => setShowModal(prev => !prev);

    const initApp = () => {
        void dispatch(loadBTCHistory(config.loadHistoryInterval as CoinInterval));
        void dispatch(loadBTCRate());

        timer.current = setInterval(() => {
            void dispatch(loadBTCRate())
        }, config.refreshRate)

        const exchangeHistory = localStorageService.get<ITradeHistory[]>(localStorageKeys.EXCHANGE_HISTORY)
        const usd = localStorageService.get<string>(localStorageKeys.USD_BALANCE)
        const btcBalance = localStorageService.get<string>(localStorageKeys.BTC_BALANCE)
        const usdBalance = usd ? Number(usd) : 1000 // initial value
        dispatch(setUsdBalance(usdBalance))
        dispatch(setBtcBalance(Number(btcBalance)))
        dispatch(setExchangeHistory(exchangeHistory ?? []))
    }

    const onSubmit = (type: TRANSACTION_TYPE, data: ITradeContract) => {
        if (type === TRANSACTION_TYPE.SELL && btcBalance < data.btc) {
            error('Your balance is insufficient.')
            return

        }
        if (type === TRANSACTION_TYPE.BUY && usdBalance < data.usd) {
            error('Your balance is insufficient.')
            return

        }

        dispatch(exchangeCurrencyAction({ type, data }))
        success('You have successfully exchanged BTC');
        if (showModal) toggleModal()
    }

    useEffect(() => {
        initApp()
        return () => {
            if (timer.current) clearInterval(timer.current)
        }
    }, [dispatch]);


    // Used to keep balances and history between sessions
    useEffect(() => {
        localStorageService.set(localStorageKeys.USD_BALANCE, usdBalance)
    }, [usdBalance]);
    useEffect(() => {
        localStorageService.set(localStorageKeys.BTC_BALANCE, btcBalance)
    }, [btcBalance]);
    useEffect(() => {
        localStorageService.set(localStorageKeys.EXCHANGE_HISTORY, exchangeHistory)
    }, [exchangeHistory]);


    return (
        <div className="container mx-auto lg:px-4">
            <div className="flex items-center gap-4 ">
                <Chart data={history}/>
                <div className="hidden lg:block">
                    <Form onSubmit={onSubmit} rate={rate}/>
                </div>
            </div>

            <div className="lg:hidden">
                <Button className="w-full mt-4" onClick={toggleModal}>Trade</Button>
                <Modal show={showModal} onClose={toggleModal}>
                    <Form onSubmit={onSubmit} rate={rate}/>
                </Modal>
            </div>

            <TradingHistory history={exchangeHistory}/>

        </div>
    );
};

export default Dashboard;
