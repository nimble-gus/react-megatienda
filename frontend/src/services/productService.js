export const createFullProduct = async (product) => {
    const res = await fetch(`${process.env.REACT_APP_API_URL}/api/products/full`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(product)
    });
    return res.json();
};

export const getCategories = async () => {
    const res = await fetch(`${process.env.REACT_APP_API_URL}/api/categories`);
    return res.json();
};