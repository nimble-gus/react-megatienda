export const getColors = async () => {
    const res = await fetch(`${process.env.REACT_APP_API_URL}/api/colors`);
    if (!res.ok) throw new Error('Error al obtener colores');
    return res.json();
};
