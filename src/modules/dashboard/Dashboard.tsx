import React, { useEffect, useState } from 'react';
import DashboardService from './service'
import { Chart } from "@components";
import { Button, Modal } from "@components/UI";
import Form from "./components/Form";
const Dashboard = () => {
    const [data, setData] = useState([])
    const [showModal, setShowModal] = useState(false);
    const toggleModal = () => setShowModal(prev => !prev)

    useEffect(() => {
        DashboardService.getBTCHistory('h1').then(setData)
    }, []);
    return (
        <div className="container mx-auto px-4">
            <div className="flex items-center gap-4 ">
                <Chart data={data}/>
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
