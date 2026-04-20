import React, { useEffect, useState } from 'react';
import { Chart } from "@components";
import { Button, Modal } from "@components/UI";
import Form from "./components/Form";
import { useAppDispatch, useAppSelector } from "@shared/hooks";
import { loadBTCHistory, loadBTCRate } from "./store/actions.ts";
import { config } from "@shared/constants/config.ts";
import { localStorageKeys, localStorageService } from "@shared/utils/localStorage";
import { setUsdBalance, setBtcBalance } from "./store/reducer.ts";
const Dashboard = () => {
    const dispatch = useAppDispatch();
    const history = useAppSelector(state => state.dashboard.pricesHistory);
    // const rate = useAppSelector(state => state.dashboard.btcRate);
    const [showModal, setShowModal] = useState(false);
    const toggleModal = () => setShowModal(prev => !prev);

    const initApp = () => {
        void dispatch(loadBTCHistory(config.loadHistoryInterval));
        void dispatch(loadBTCRate());

        setInterval(() => {
            void dispatch(loadBTCRate())
        }, config.refreshRate)

        const usd = localStorageService.get<string>(localStorageKeys.USD_BALANCE)
        const btcBalance = localStorageService.get<string>(localStorageKeys.BTC_BALANCE)
        const usdBalance = usd ? Number(usd) : 1000 // initial value
        dispatch(setUsdBalance(usdBalance))
        dispatch(setBtcBalance(Number(btcBalance)))
    }

    useEffect(initApp, []);


    return (
        <div className="container mx-auto px-4">
            <div className="flex items-center gap-4 ">
                <Chart data={history}/>
                <div>
                    <Form/>
                </div>
            </div>

            {/*mobile*/}
            <Button>Trade</Button>
            <Modal show={showModal} onClose={toggleModal}>
                <Form/>
            </Modal>

        </div>
    );
};

export default Dashboard;
