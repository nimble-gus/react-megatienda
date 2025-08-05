export const getCategories = async () => {
    const res = await fetch(`${process.env.REACT_APP_API_URL}/api/categories`);
    if (!res.ok) throw new Error('Error al obtener categorías');
    return res.json();
};