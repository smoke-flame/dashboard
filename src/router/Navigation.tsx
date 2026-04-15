import React from 'react';
import { Routes, Route } from "react-router-dom";
import { Dashboard } from "@modules/dashboard";
import { Profile } from "@modules/profile";
import { Container } from "@modules/layout";
import { routes } from "@shared/constants/routes";

const Navigation = () => {
    return (
        <Routes>
            <Route path="/" element={<Container />}>
                <Route path={routes.home} element={<Dashboard />} />
                <Route path={routes.profile} element={<Profile />} />
            </Route>
        </Routes>
    );
};

export default Navigation;
