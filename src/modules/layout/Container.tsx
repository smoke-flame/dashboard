import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from "./components/Header.tsx";
import Footer from "./components/Footer.tsx";

const Container = () => {
    return (
        <main className="px-4">
            <Header/>
           <section>
               <Outlet/>
           </section>
            <Footer/>
        </main>
    );
};

export default Container;
