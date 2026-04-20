import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from "./components/Header.tsx";

const Container = () => {
    return (
        <main className="px-4">
            <Header/>
           <section>
               <Outlet/>
           </section>
        </main>
    );
};

export default Container;
