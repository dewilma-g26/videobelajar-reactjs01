import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './components/pages/HomePage.jsx';
import Admin from './components/pages/AdminDashboard.jsx';
import LoginPage from './components/pages/LoginPage.jsx';
import RegisterPage from './components/pages/RegisterPage.jsx';

import './styles/admin.css';
import './styles/auth.css';
import './styles/header.css';
import './styles/home.css';
import './styles/main.css';
const App = () => {
    const [products, setProducts] = useState(() => {
        const stored = localStorage.getItem("products");
        return stored ? JSON.parse(stored) : [];
    });

    useEffect(() => {
        localStorage.setItem("products", JSON.stringify(products));
    }, [products]);

    const addProduct = (newProduct) => {
        setProducts(prevProducts => [
            { ...newProduct, id: crypto.randomUUID() },
            ...prevProducts
        ]);
    };

    const editProduct = (updatedProduct) => {
        setProducts(prevProducts =>
            prevProducts.map(p => p.id === updatedProduct.id ? updatedProduct : p)
        );
    };

    const deleteProduct = (id) => {
        setProducts(prevProducts => prevProducts.filter(p => p.id !== id));
    };

    return (
        <Router>
            <Routes>
                <Route path="/" element={<HomePage products={products} />} />
                <Route
                    path="/admin"
                    element={
                        <Admin
                            products={products}
                            addProduct={addProduct}
                            editProduct={editProduct}
                            deleteProduct={deleteProduct}
                        />
                    }
                />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
            </Routes>
        </Router>
    );
};

export default App;