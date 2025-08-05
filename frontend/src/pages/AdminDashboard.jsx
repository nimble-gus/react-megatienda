import React, { useEffect, useState } from 'react';
import { getSales, getKpis } from '../services/salesService';
import KPICard from '../components/admin/KPICard';
import SalesTable from '../components/admin/SalesTable';
import DashboardHeader from '../components/admin/DashboardHeader';
import ProductForm from '../components/admin/ProductForm';
import '../styles/AdminDashboard.css';

const AdminDashboard = () => {
    const [sales, setSales] = useState([]);
    const [kpis, setKpis] = useState({});
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [showProductForm, setShowProductForm] = useState(false);

    const fetchData = async () => {
        const salesData = await getSales(startDate, endDate);
        setSales(salesData);

        const kpisData = await getKpis();
        setKpis(kpisData);
    };

    useEffect(() => {
        fetchData();
    }, [startDate, endDate]);

    const handleDateChange = (type, value) => {
        if (type === 'start') setStartDate(value);
        if (type === 'end') setEndDate(value);
    };

    return (
        <div className="admin-dashboard">
            <h1>Panel de Administración</h1>
            <DashboardHeader 
                startDate={startDate} 
                endDate={endDate} 
                onDateChange={handleDateChange} 
                onAddProduct={() => setShowProductForm(!showProductForm)}
            />
            <div className="kpi-container">
                <KPICard title="Total Ventas" value={`$${kpis.totalVentas?.toFixed(2)}`} />
                <KPICard title="Total Pedidos" value={kpis.totalPedidos} />
                <KPICard title="Total Clientes" value={kpis.totalClientes} />
            </div>
            {showProductForm && <ProductForm />}
            <SalesTable sales={sales} />
        </div>
    );
};

export default AdminDashboard;
