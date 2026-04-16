import React, { useEffect } from 'react';
import DashboardService from './service'
const Dashboard = () => {

    useEffect(() => {
        DashboardService.getBTCHistory('h1').then(console.log)
    }, []);
    return (
        <div>
            Dashboard
        </div>
    );
};

export default Dashboard;
