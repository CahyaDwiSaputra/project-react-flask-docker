import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './css/landingpage.css'; // Pastikan path ini benar
import { FaWaveSquare, FaMapMarkedAlt, FaToggleOn, FaMicrophone, FaBell, FaChartBar, FaBars, FaTimes } from 'react-icons/fa';

const LandingPage = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    return (
        <div className="landing-page">
            <nav className="navbar">
                <div className="navbar-container container">
                    {/* Logo (Tetap di Kiri) */}
                    <a href="#home" className="nav-logo">
                        <img src="/assets/logoRT.png" alt="RawatTani Logo" />
                    </a>

                    {/* Menu untuk Desktop (Selalu di Tengah) */}
                    <ul className="nav-links-desktop">
                        <li><a href="#features">Fitur</a></li>
                        <li><a href="#benefits">Manfaat</a></li>
                        <li><a href="#how-it-works">Cara Kerja</a></li>
                        <li><a href="#about">Tentang</a></li>
                    </ul>
                    <div className="nav-buttons-desktop">
                        <Link to="/login" className="btn btn-login">Login</Link>
                        <Link to="/register" className="btn btn-signup">Daftar Gratis</Link>
                    </div>

                    {/* Ikon Hamburger (Hanya untuk Mobile) */}
                    <div className="hamburger-menu" onClick={toggleMenu}>
                        {isMenuOpen ? <FaTimes /> : <FaBars />}
                    </div>
                </div>

                {/* Menu Dropdown untuk Mobile */}
                <div className={isMenuOpen ? "nav-menu-mobile active" : "nav-menu-mobile"}>
                    <ul>
                        <li><a href="#features" onClick={toggleMenu}>Fitur</a></li>
                        <li><a href="#benefits" onClick={toggleMenu}>Manfaat</a></li>
                        <li><a href="#how-it-works" onClick={toggleMenu}>Cara Kerja</a></li>
                        <li><a href="#about" onClick={toggleMenu}>Tentang</a></li>
                    </ul>
                    <div className="nav-buttons-mobile">
                        <Link to="/login" className="btn btn-login">Login</Link>
                        <Link to="/register" className="btn btn-signup">Sign Up</Link>
                    </div>
                </div>
            </nav>

            <main>
                <section className="hero" id="home">
                    <div className="container">
                        <div className="hero-grid">
                            <div className="hero-text">
                                <span className="hero-badge">🌱 Solusi IoT Untuk Pertanian Modern</span>
                                <h1>Tingkatkan Produksi Sawah dengan Teknologi IoT</h1>
                                <p>RawatTani adalah platform monitoring IoT pertanian yang membantu petani meningkatkan hasil panen melalui sensor cerdas, analisis data real-time, dan kontrol otomatis perangkat.</p>
                                <Link to="/register" className="btn-cta">Mulai Sekarang</Link>
                            </div>
                            <div className="hero-image">
                                <img src="/assets/picLP1.png" alt="Ilustrasi Pertanian Modern RawatTani" />
                            </div>
                        </div>
                    </div>
                </section>

                <section id="features" className="section bg-light">
                    <div className="container">
                        <p className="section-subtitle">Fitur Unggulan</p>
                        <h2 className="section-title">RawatTani menawarkan solusi inovatif untuk mengatasi tantangan pertanian modern dengan teknologi terdepan</h2>
                        <div className="features-grid">
                           <div className="feature-card">
                                <div className="icon"><FaWaveSquare /></div>
                                <h3>Monitoring Sensor Real-Time</h3>
                                <p>Pantau kondisi sawah secara real-time dengan sensor IoT canggih untuk kelembaban, suhu, dan pH tanah.</p>
                            </div>
                            <div className="feature-card">
                                <div className="icon"><FaMapMarkedAlt /></div>
                                <h3>GIS & Heatmap</h3>
                                <p>Visualisasi data geografis dengan peta interaktif dan heatmap untuk analisis penyebaran hama.</p>
                            </div>
                            <div className="feature-card">
                                <div className="icon"><FaToggleOn /></div>
                                <h3>Kontrol Perangkat Jarak Jauh</h3>
                                <p>Kendalikan perangkat IoT seperti pompa air dan ultrasonic pengendalian hama dari mana saja.</p>
                            </div>
                             <div className="feature-card">
                                <div className="icon"><FaMicrophone /></div>
                                <h3>Voice Control</h3>
                                <p>Kontrol perangkat menggunakan perintah suara dalam bahasa Indonesia untuk kemudahan maksimal.</p>
                            </div>
                            <div className="feature-card">
                                <div className="icon"><FaBell /></div>
                                <h3>Notifikasi Cerdas</h3>
                                <p>Dapatkan peringatan otomatis saat ada anomali sensor atau deteksi serangan hama.</p>
                            </div>
                            <div className="feature-card">
                                <div className="icon"><FaChartBar /></div>
                                <h3>Analisis & Statistik</h3>
                                <p>Dashboard komprehensif dengan grafik dan laporan untuk mengoptimalkan produktivitas sawah.</p>
                            </div>
                        </div>
                    </div>
                </section>
                
                <section id="benefits" className="section container">
                    <h2 className="section-title">Manfaat Bagi Petani</h2>
                    <p className="section-subtitle">Implementasi RawatTani memberikan dampak positif yang signifikan bagi produktivitas dan efisiensi pertanian Anda.</p>
                    <div className="two-column-layout reverse">
                        <div className="text-content">
                            <h2>Peningkatan Hasil Panen</h2>
                            <p>Dengan deteksi hama dini dan penanganan yang cepat, potensi kerugian hasil panen dapat ditekan secara drastis, sehingga meningkatkan keuntungan Anda.</p>
                            <h2>Efisiensi Waktu & Tenaga</h2>
                            <p>Sistem monitoring otomatis mengurangi kebutuhan untuk pengecekan lahan secara manual setiap saat.</p>
                            <h2>Pertanian Berkelanjutan</h2>
                            <p>Mengurangi penggunaan pestisida kimia tidak hanya menghemat biaya, tetapi juga menjaga kesehatan tanah.</p>
                        </div>
                        <div className="image-content">
                            <img src="https://images.unsplash.com/photo-1499529112087-3cb3b73cec95?q=80&w=1974" alt="Petani tersenyum di sawah" />
                        </div>
                    </div>
                </section>

                <section id="how-it-works" className="section bg-light">
                    <div className="container">
                        <h2 className="section-title">Bagaimana Cara Kerjanya?</h2>
                        <p className="section-subtitle">Sistem kami bekerja melalui tiga langkah sederhana untuk memberikan perlindungan maksimal pada lahan Anda.</p>
                        <div className="features-grid">
                            <div className="feature-card">
                                <div className="icon">1</div>
                                <h3>Pasang Perangkat</h3>
                                <p>Tempatkan perangkat sensor RawatTani di titik-titik strategis di lahan pertanian Anda.</p>
                            </div>
                            <div className="feature-card">
                                <div className="icon">2</div>
                                <h3>Pantau Dashboard</h3>
                                <p>Login ke dashboard web kami untuk melihat data real-time dari semua sensor.</p>
                            </div>
                            <div className="feature-card">
                                <div className="icon">3</div>
                                <h3>Terima Notifikasi</h3>
                                <p>Sistem akan secara otomatis mengirimkan peringatan ke ponsel Anda jika ada anomali.</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section id="about" className="section container">
                     <div className="two-column-layout">
                        <div className="text-content">
                            <h2>Tentang Kami</h2>
                            <p>RawatTani adalah sebuah proyek inovatif yang lahir dari kepedulian terhadap ketahanan pangan dan kesejahteraan petani. Kami percaya bahwa teknologi dapat menjadi jembatan untuk pertanian yang lebih produktif, efisien, dan berkelanjutan.</p>
                        </div>
                        <div className="image-content">
                            <img src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=2070" alt="Diskusi tentang pertanian modern" />
                        </div>
                    </div>
                </section>

                <section className="cta-section">
                    <div className="container">
                        <h2>Siap Meningkatkan Hasil Panen Anda?</h2>
                        <p>Bergabunglah dengan ratusan petani lainnya yang telah merasakan manfaat teknologi RawatTani.</p>
                        <Link to="/register" className="btn-cta-white">Daftar Sekarang</Link>
                    </div>
                </section>
            </main>

            <footer className="footer">
                <div className="container">
                    <div className="footer-grid">
                        <div className="footer-col">
                            <img src="/assets/logoRT.png" alt="RawatTani Logo" className="footer-logo" />
                            <p>Memberdayakan petani dengan teknologi cerdas untuk masa depan pertanian yang lebih baik.</p>
                        </div>
                        <div className="footer-col">
                            <h4>Jelajahi</h4>
                            <ul>
                                <li><a href="#features">Fitur</a></li>
                                <li><a href="#benefits">Manfaat</a></li>
                                <li><a href="#how-it-works">Cara Kerja</a></li>
                                <li><a href="#about">Tentang</a></li>
                            </ul>
                        </div>
                        <div className="footer-col">
                            <h4>Layanan</h4>
                            <ul>
                                <li><a href="#">Deteksi Hama</a></li>
                                <li><a href="#">Kontrol IoT</a></li>
                                <li><a href="#">Analitik Data</a></li>
                            </ul>
                        </div>
                        <div className="footer-col">
                            <h4>Hubungi Kami</h4>
                            <p>Jl. Ir. Sutami 36, Surakarta</p>
                            <p>info@rawattani.com</p>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <p>&copy; {new Date().getFullYear()} RawatTani. All Rights Reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;