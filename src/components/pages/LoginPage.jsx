import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../layouts/Header.jsx';
import Footer from '../layouts/Footer.jsx';
import FormInput from '../ui/FormInput.jsx';
import Button from '../ui/Button.jsx';
import GoogleIcon from '../../image/logos_google-icon.png';

const LoginPage = () => {
    return (
        <div className="body">
            <Header type="auth" />
            <main className="main">
                <h1>Masuk ke Akun</h1>
                <p className="tagline">Yuk, lanjutin belajarmu di videobelajar</p>
                <form action="#" method="post">
                    <FormInput
                        id="email"
                        label="E-Mail"
                        type="email"
                        name="email"
                        required
                        autocomplete="email"
                    />
                    <FormInput
                        id="password"
                        label="Kata Sandi"
                        type="password"
                        name="password"
                        required
                        autocomplete="current-password"
                    />
                    <div className="forgot-password">
                        <p>
                            <Link to="/forgot-password" className="forgot-password-link">Lupa Password?</Link>
                        </p>
                    </div>
                    <div className="form-buttons">
                        <Button type="submit" className="primary">Masuk</Button>
                    </div>
                    <div className="form-buttons">
                        <Button type="button" className="secondary" onClick={() => window.location.href='/register'}>Daftar</Button>
                    </div>
                    <div className="divider">
                        <p>atau</p>
                    </div>
                    <div className="form-buttons">
                        <Button type="button" className="google" onClick={() => window.location.href='https://www.google.com'}>
                            <img src={GoogleIcon} alt="Google Icon" className="google-icon" /> Masuk dengan Google
                        </Button>
                    </div>
                </form>
            </main>
            <Footer />
        </div>
    );
};

export default LoginPage;