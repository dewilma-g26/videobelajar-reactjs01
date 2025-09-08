import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../../styles/header.css';
import Logo from '../../image/Logo.png';
import Avatar from '../../image/Avatar.png';

const Header = ({ type }) => {
    const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);

    const handleCategoryClick = () => {
        setIsCategoryDropdownOpen(!isCategoryDropdownOpen);
    };

    return (
        <header className="header">
            <img src={Logo} alt="Logo" />
            {type === 'home' && (
                <nav className="header-nav">
                    <div className="category-dropdown-container">
                        <span onClick={handleCategoryClick} className="header-link category-link">Kategori</span>
                        {isCategoryDropdownOpen && (
                            <ul className="category-dropdown-list">
                                <li><Link to="/semua-kelas" className="dropdown-item-link">Semua Kelas</Link></li>
                                <li><Link to="/kategori/pemasaran" className="dropdown-item-link">Pemasaran</Link></li>
                                <li><Link to="/kategori/desain" className="dropdown-item-link">Desain</Link></li>
                                <li><Link to="/kategori/pengembangan-diri" className="dropdown-item-link">Pengembangan Diri</Link></li>
                                <li><Link to="/kategori/bisnis" className="dropdown-item-link">Bisnis</Link></li>
                                <li className="dropdown-divider"></li>
                                <li><Link to="/admin" className="dropdown-item-link admin-dropdown-link">Admin Dashboard</Link></li>
                            </ul>
                        )}
                    </div>
                    <div className="profile-avatar">
                        <img src={Avatar} alt="Avatar" />
                    </div>
                </nav>
            )}
            {type === 'auth' && (
                <nav className="header-nav">
                    <Link to="/register" className="header-link">Daftar</Link>
                    <Link to="/login" className="header-link button">Masuk</Link>
                </nav>
            )}
        </header>
    );
};

export default Header;