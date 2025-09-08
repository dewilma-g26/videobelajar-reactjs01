import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../layouts/Header.jsx';
import Footer from '../layouts/Footer.jsx';
import CourseCard from '../ui/Course.Card.jsx';
import NewsletterForm from '../ui/NewsletterForm.jsx';
import CourseThumbnail1 from '../../image/Rectangle 22957.png';
import CourseThumbnail2 from '../../image/Rectangle 22957 (1).png';
import CourseThumbnail3 from '../../image/Rectangle 22957 (2).png';
import CourseThumbnail4 from '../../image/Rectangle 22957 (3).png';
import CourseThumbnail5 from '../../image/Rectangle 22957 (4).png';
import CourseThumbnail6 from '../../image/Rectangle 22957 (5).png';
import CourseThumbnail7 from '../../image/Rectangle 22957 (6).png';
import CourseThumbnail8 from '../../image/Rectangle 22957 (7).png';
import CourseThumbnail9 from '../../image/Rectangle 22957 (8).png';
import InstructorAvatar1 from '../../image/mini-avatar.png';
import InstructorAvatar2 from '../../image/Avatar (1).png';
import InstructorAvatar3 from '../../image/Avatar (2).png';
import InstructorAvatar4 from '../../image/Avatar (3).png';
import InstructorAvatar5 from '../../image/Avatar (4).png';
import InstructorAvatar6 from '../../image/Avatar (5).png';
import InstructorAvatar7 from '../../image/Avatar (6).png';
import InstructorAvatar8 from '../../image/Avatar (7).png';
import InstructorAvatar9 from '../../image/Avatar (8).png';

const staticCourses = [
    { thumbnail: CourseThumbnail1, title: 'Big 4 Auditor Financial Analyst', description: 'Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik', instructorAvatar: InstructorAvatar1, instructorName: 'Jenna Ortega', instructorTitle: 'Senior Accountant di Gojek', rating: '3.5', reviews: '86', price: 'Rp.300K', id: 'static-1' },
    { thumbnail: CourseThumbnail2, title: 'Big 4 Auditor Financial Analyst', description: 'Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik', instructorAvatar: InstructorAvatar2, instructorName: 'Jenna Ortega', instructorTitle: 'Senior Accountant di Gojek', rating: '3.5', reviews: '86', price: 'Rp.300K', id: 'static-2' },
    { thumbnail: CourseThumbnail3, title: 'Big 4 Auditor Financial Analyst', description: 'Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik', instructorAvatar: InstructorAvatar3, instructorName: 'Jenna Ortega', instructorTitle: 'Senior Accountant di Gojek', rating: '3.5', reviews: '86', price: 'Rp.300K', id: 'static-3' },
    { thumbnail: CourseThumbnail4, title: 'Big 4 Auditor Financial Analyst', description: 'Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik', instructorAvatar: InstructorAvatar4, instructorName: 'Jenna Ortega', instructorTitle: 'Senior Accountant di Gojek', rating: '3.5', reviews: '86', price: 'Rp.300K', id: 'static-4' },
    { thumbnail: CourseThumbnail5, title: 'Big 4 Auditor Financial Analyst', description: 'Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik', instructorAvatar: InstructorAvatar5, instructorName: 'Jenna Ortega', instructorTitle: 'Senior Accountant di Gojek', rating: '3.5', reviews: '86', price: 'Rp.300K', id: 'static-5' },
    { thumbnail: CourseThumbnail6, title: 'Big 4 Auditor Financial Analyst', description: 'Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik', instructorAvatar: InstructorAvatar6, instructorName: 'Jenna Ortega', instructorTitle: 'Senior Accountant di Gojek', rating: '3.5', reviews: '86', price: 'Rp.300K', id: 'static-6' },
    { thumbnail: CourseThumbnail7, title: 'Big 4 Auditor Financial Analyst', description: 'Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik', instructorAvatar: InstructorAvatar7, instructorName: 'Jenna Ortega', instructorTitle: 'Senior Accountant di Gojek', rating: '3.5', reviews: '86', price: 'Rp.300K', id: 'static-7' },
    { thumbnail: CourseThumbnail8, title: 'Big 4 Auditor Financial Analyst', description: 'Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik', instructorAvatar: InstructorAvatar8, instructorName: 'Jenna Ortega', instructorTitle: 'Senior Accountant di Gojek', rating: '3.5', reviews: '86', price: 'Rp.300K', id: 'static-8' },
    { thumbnail: CourseThumbnail9, title: 'Big 4 Auditor Financial Analyst', description: 'Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik', instructorAvatar: InstructorAvatar9, instructorName: 'Jenna Ortega', instructorTitle: 'Senior Accountant di Gojek', rating: '3.5', reviews: '86', price: 'Rp.300K', id: 'static-9' },
];

const HomePage = ({ products = [] }) => {
    const dynamicCourses = products.map(product => ({
        ...product,
        title: product.name,
        thumbnail: product.thumbnail,
        description: product.description || 'Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik',
        instructorAvatar: product.instructorAvatar,
        instructorName: product.instructorName || 'Admin',
        instructorTitle: product.instructorTitle || 'Dibuat oleh Admin',
        rating: '5.0',
        reviews: '0',
        price: product.price.startsWith('Rp.') ? product.price : `Rp.${product.price}`,
    }));

    const allCourses = [...dynamicCourses, ...staticCourses];

    return (
        <div className="body">
            <Header type="home" />
            <main className="main-content">
                <section className="hero-section">
                    <div className="hero-content">
                        <h1>Revolusi Pembelajaran: Temukan Ilmu Baru melalui Platform Video Interaktif!</h1>
                        <p>Temukan ilmu baru yang menarik dan mendalam melalui koleksi video pembelajaran berkualitas tinggi. Tidak hanya itu. Anda juga dapat berpartisipasi dalam latihan interaktif yang akan meningkatkan pemahaman Anda.</p>
                        <button className="button primary">Temukan Video Course untuk Dipelajari!</button>
                    </div>
                </section>
                <section className="featured-courses-section">
                    <h2>Koleksi Video Pembelajaran Unggulan</h2>
                    <p>Jelajahi Dunia Pengetahuan Melalui Pilihan Kami</p>
                    <nav className="category-navigation">
                        <ul>
                            <li><Link to="/semua-kelas" className="active">Semua Kelas</Link></li>
                            <li><Link to="/kategori/pemasaran" className="active">Pemasaran</Link></li>
                            <li><Link to="/kategori/desain" className="active">Desain</Link></li>
                            <li><Link to="/kategori/pengembangan-diri" className="active">Pengembangan Diri</Link></li>
                            <li><Link to="/kategori/bisnis" className="active">Bisnis</Link></li>
                        </ul>
                    </nav>
                    <div className="course-cards-container">
                        {allCourses.map((course) => (
                            <CourseCard key={course.id} {...course} />
                        ))}
                    </div>
                </section>
                <section className="newsletter-section">
                    <NewsletterForm />
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default HomePage;