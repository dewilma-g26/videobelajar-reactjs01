import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../layouts/Header.jsx';
import Footer from '../layouts/Footer.jsx';
import FormInput from '../ui/FormInput.jsx';
import Button from '../ui/Button.jsx';
import GoogleIcon from '../../image/logos_google-icon.png';

const RegisterPage = () => {
    return (
        <div className="body">
            <Header type="auth" />
            <main className="main">
                <h1>Pendaftaran Akun</h1>
                <p className="tagline">Yuk, daftarkan akunmu sekarang juga!</p>
                <form action="#" method="post">
                    <FormInput
                        id="fullname"
                        label="Nama Lengkap"
                        type="text"
                        name="fullname"
                        required
                        autocomplete="name"
                    />
                    <FormInput
                        id="email"
                        label="E-Mail"
                        type="email"
                        name="email"
                        required
                        autocomplete="email"
                    />
                    <div className="form-group">
                        <label htmlFor="phone">No. HP <span className="required-star">*</span></label>
                        <div className="phone-input-group">
                            <select id="country-code" name="country-code" className="country-code-select">
                                <option value="+62">(+62)</option>
                                <option value="+1">(+1)</option>
                                <option value="+44">(+44)</option>
                            </select>
                            <input type="tel" id="phone" name="phone" required autocomplete="tel" />
                        </div>
                    </div>
                    <FormInput
                        id="password"
                        label="Kata Sandi"
                        type="password"
                        name="password"
                        required
                        autocomplete="new-password"
                    />
                    <FormInput
                        id="confirm-password"
                        label="Konfirmasi Kata Sandi"
                        type="password"
                        name="confirm-password"
                        required
                        autocomplete="new-password"
                    />
                    <div className="forgot-password">
                        <p>
                            <Link to="/forgot-password" className="forgot-password-link">Lupa Password?</Link>
                        </p>
                    </div>
                    <div className="form-buttons">
                        <Button type="submit" className="primary">Daftar</Button>
                    </div>
                    <div className="form-buttons">
                        <Button type="button" className="secondary" onClick={() => window.location.href='/login'}>Masuk</Button>
                    </div>
                    <div className="divider">
                        <p>atau</p>
                    </div>
                    <div className="form-buttons">
                        <Button type="button" className="google" onClick={() => window.location.href='https://www.google.com'}>
                            <img src={GoogleIcon} alt="Google Icon" className="google-icon" /> Daftar dengan Google
                        </Button>
                    </div>
                </form>
            </main>
            <Footer />
        </div>
    );
};

export default RegisterPage;