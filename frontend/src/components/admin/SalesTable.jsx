import React from 'react';

const SalesTable = ({ sales }) => {
    return (
        <table className="sales-table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Fecha</th>
                    <th>Cliente</th>
                    <th>Total</th>
                </tr>
            </thead>
            <tbody>
                {sales.map((s) => (
                    <tr key={s.id}>
                        <td>{s.id}</td>
                        <td>{new Date(s.fecha).toLocaleDateString()}</td>
                        <td>{s.cliente}</td>
                        <td>${s.total.toFixed(2)}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

export default SalesTable;
