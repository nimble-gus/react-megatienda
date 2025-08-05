import React from 'react';
import Topbar from '../components/Header/Topbar';
import Header from '../components/Header/Header';
import '../styles/HomePage.css';

const HomePage = () => {
    return (
        <>
            <Topbar />
            <Header />
            <main className="home-main">
                <section className="home-placeholder">
                    <h2>Bienvenido a LaMegaTiendaGT</h2>
                    <p>Explora nuestras ofertas y productos destacados</p>
                </section>
            </main>
        </>
    );
};

export default HomePage;