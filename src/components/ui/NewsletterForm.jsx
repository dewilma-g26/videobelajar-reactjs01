import React from 'react';
import Button from './Button.jsx';

const NewsletterForm = () => {
    return (
        <>
            <p>NEWSLETTER</p>
            <h2>Mau Belajar Lebih Banyak?</h2>
            <p>Daftarkan dirimu untuk mendapatkan informasi terbaru dan penawaran spesial dari program-program terbaik hariesok.id</p>
            <form action="#" method="post" className="newsletter-form">
                <input type="email" placeholder="Masukan Emailmu" required />
                <Button type="submit" className="secondary">Subscribe</Button>
            </form>
        </>
    );
};

export default NewsletterForm;