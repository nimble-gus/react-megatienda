export const getSales = async (start, end) => {
    let url = `${process.env.REACT_APP_API_URL}/api/sales`;
    if (start && end) {
        url += `?start=${start}&end=${end}`;
    }
    const res = await fetch(url);
    if (!res.ok) throw new Error('Error al obtener ventas');
    return res.json();
};

export const getKpis = async () => {
    const res = await fetch(`${process.env.REACT_APP_API_URL}/api/sales/kpis`);
    if (!res.ok) throw new Error('Error al obtener KPIs');
    return res.json();
};
