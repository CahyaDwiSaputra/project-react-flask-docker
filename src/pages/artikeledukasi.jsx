import React, { useState } from 'react';
import { FaSearch, FaArrowRight } from 'react-icons/fa';
import './css/artikeledukasi.css';

// Data artikel statis (nanti bisa dari API)
const allArticles = [
    { id: 1, title: 'Tips Mengendalikan Hama Tikus di Sawah', category: 'Pengendalian Hama', readTime: '5 menit', date: '25 Sep 2025', description: 'Panduan lengkap menggunakan teknologi ultrasonic untuk mengusir hama tikus secara efektif.', image: 'https://images.unsplash.com/photo-1594495894542-a46cc73e081a?q=80&w=2071' },
    { id: 2, title: 'Teknologi IoT untuk Pertanian Modern', category: 'Teknologi Pertanian', readTime: '7 menit', date: '24 Sep 2025', description: 'Manfaatkan sensor IoT untuk monitoring kondisi sawah secara real-time dan tingkatkan hasil panen.', image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=2070' },
    { id: 3, title: 'Cara Meningkatkan Hasil Panen Padi', category: 'Tips Petani', readTime: '6 menit', date: '23 Sep 2025', description: 'Manfaat dan cara aplikasi pupuk organik yang tepat untuk hasil panen maksimal dengan kualitas terbaik.', image: 'https://images.unsplash.com/photo-1563242039-491a53579a4b?q=80&w=2070' },
    { id: 4, title: 'Mengenal Hama Wereng dan Cara Mengatasinya', category: 'Pengendalian Hama', readTime: '5 menit', date: '22 Sep 2025', description: 'Identifikasi dini dan pengendalian hama wereng untuk melindungi tanaman padi dari kerusakan fatal.', image: 'https://plus.unsplash.com/premium_photo-1673292120618-9750b3e51a61?q=80&w=2070' },
    { id: 5, title: 'Sistem Irigasi Cerdas untuk Efisiensi Air', category: 'Teknologi Pertanian', readTime: '8 menit', date: '21 Sep 2025', description: 'Optimalkan penggunaan air dengan sistem irigasi otomatis berbasis sensor kelembaban tanah.', image: 'https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?q=80&w=1887' },
    { id: 6, title: 'Panduan Pemupukan Organik untuk Padi', category: 'Tips Petani', readTime: '6 menit', date: '20 Sep 2025', description: 'Manfaat dan cara aplikasi pupuk organik yang tepat untuk meningkatkan kesuburan tanah.', image: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?q=80&w=1974' },
];

const categories = ['Semua', 'Tips Petani', 'Pengendalian Hama', 'Teknologi Pertanian'];

const ArtikelEdukasi = () => {
    // State untuk input pencarian dan filter kategori
    const [searchTerm, setSearchTerm] = useState('');
    const [activeCategory, setActiveCategory] = useState('Semua');

    // Event handler untuk memperbarui state saat mengetik di kolom pencarian
    const handleSearchChange = (event) => {
        setSearchTerm(event.target.value);
    };

    // Logika untuk menyaring artikel berdasarkan pencarian dan kategori
    const filteredArticles = allArticles.filter(article => {
        const matchesCategory = activeCategory === 'Semua' || article.category === activeCategory;
        const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <section>
            <h1>Artikel Edukasi</h1>
            
            {/* -- Search Bar -- */}
            <div className="search-bar-wrapper">
                <FaSearch className="search-icon" />
                <input
                    type="text"
                    placeholder="Cari artikel..."
                    className="search-input"
                    value={searchTerm}
                    onChange={handleSearchChange}
                />
            </div>

            {/* -- Category Filters -- */}
            <div className="category-filters">
                <label>Kategori:</label>
                {categories.map(category => (
                    <button
                        key={category}
                        className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
                        onClick={() => setActiveCategory(category)}
                    >
                        {category}
                    </button>
                ))}
            </div>

            {/* -- Article Grid -- */}
            <div className="article-grid-edukasi">
                {filteredArticles.map(article => (
                    <div key={article.id} className="article-card-edukasi">
                        <img src={article.image} alt={article.title} />
                        <div className="article-content">
                            <div className="article-meta">
                                <span className="category-tag">{article.category}</span>
                                <span>{article.readTime}</span>
                            </div>
                            <h3>{article.title}</h3>
                            <p>{article.description}</p>
                            <div className="article-footer">
                                <span>{article.date}</span>
                                <a href="#">
                                    Baca Selengkapnya <FaArrowRight />
                                </a>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ArtikelEdukasi;