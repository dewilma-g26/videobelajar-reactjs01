import React from 'react';
import { Link } from 'react-router-dom';
import Logo from '../../image/Logo.png';
import LinkedInIcon from '../../image/Group 3592.png';
import FacebookIcon from '../../image/Group 3591.png';
import InstagramIcon from '../../image/Group 3589.png';
import TwitterIcon from '../../image/Group 3593.png';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-section about">
                    <img src={Logo} alt="Logo" />
                    <h3>Gali Potensi Anda Melalui Pembelajaran Video di hariesok.id</h3>
                    <p>Jl. Usman Effendi NO.50 Lowokwaru, Malang</p>
                    <p>+62-877-7123-1234</p>
                </div>
                <div className="footer-section links">
                    <div>
                        <h3>Kategori</h3>
                        <ul>
                            <li><Link to="/kategori/digital-teknologi" className="active">Digital & Teknologi</Link></li>
                            <li><Link to="/kategori/pemasaran" className="active">Pemasaran</Link></li>
                            <li><Link to="/kategori/manajemen-bisnis" className="active">Manajemen Bisnis</Link></li>
                            <li><Link to="/kategori/pengembangan-diri" className="active">Pengembangan Diri</Link></li>
                            <li><Link to="/kategori/desain" className="active">Desain</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3>Perusahaan</h3>
                        <ul>
                            <li><Link to="/tentang-kami" className="active">Tentang Kami</Link></li>
                            <li><Link to="/faq" className="active">FAQ</Link></li>
                            <li><Link to="/kebijakan-privasi" className="active">Kebijakan Privasi</Link></li>
                            <li><Link to="/ketentuan-layanan" className="active">Ketentuan Layanan</Link></li>
                            <li><Link to="/bantuan" className="active">Bantuan</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3>Komunitas</h3>
                        <ul>
                            <li><Link to="/tips-sukses" className="active">Tips Sukses</Link></li>
                            <li><Link to="/blog" className="active">Blog</Link></li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <p>@2023 Gerobak Sayur All Rights Reserved.</p>
                <div className="footer-selection sosial">
                    <div className="sosial-icons">
                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"><img src={LinkedInIcon} alt="LinkedIn" /></a>
                        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><img src={FacebookIcon} alt="Facebook" /></a>
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><img src={InstagramIcon} alt="Instagram" /></a>
                        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><img src={TwitterIcon} alt="Twitter" /></a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;