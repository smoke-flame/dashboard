import React, { useEffect, useState } from 'react';
import DashboardService from './service'
import { Chart } from "@components";
import { Button, Input } from "@components/UI";
const Dashboard = () => {
    const [data, setData] =useState([])

    useEffect(() => {
        DashboardService.getBTCHistory('h1').then(setData)
    }, []);
    return (
        <div className="flex items-center gap-4">
            <Chart data={data} />
            <div>
                <Input label="USD"/>
                <Button>Trade</Button>
            </div>
        </div>
    );
};

export default Dashboard;
