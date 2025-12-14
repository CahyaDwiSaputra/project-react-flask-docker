import React, { useState } from 'react';
import './css/dashboard.css';
import './css/AdminArtikelEdukasi.css';
import { FaSearch, FaPlus, FaBook, FaPen, FaTrash } from 'react-icons/fa';

// Data awal untuk artikel (nanti bisa dari API)
const initialArticles = [
    { id: 1, title: 'Cara Efektif Mengendalikan Hama Tikus', category: 'Pengendalian Hama', date: '2025-10-01', author: 'Admin' },
    { id: 2, title: 'Mengenal Wereng Coklat', category: 'Pengendalian Hama', date: '2025-09-28', author: 'Admin' },
    { id: 3, title: 'Teknologi IoT untuk Pertanian', category: 'Teknologi', date: '2025-09-25', author: 'Admin' },
    { id: 4, title: 'Tips Merawat Tanaman Padi', category: 'Tips Pertanian', date: '2025-09-20', author: 'Admin' },
];

const AdminArtikelEdukasi = () => {
    const [articles, setArticles] = useState(initialArticles);
    const [searchTerm, setSearchTerm] = useState('');

    // Event handler untuk menghapus artikel
    const handleDeleteArticle = (articleId, articleTitle) => {
        if (window.confirm(`Apakah Anda yakin ingin menghapus artikel "${articleTitle}"?`)) {
            setArticles(currentArticles => currentArticles.filter(article => article.id !== articleId));
        }
    };

    // Logika untuk menyaring artikel berdasarkan pencarian
    const filteredArticles = articles.filter(article =>
        article.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <section>
            <h1>Artikel Edukasi</h1>

            <div className="admin-card">
                <div className="article-header">
                    <div className="search-wrapper">
                        <FaSearch className="search-icon" />
                        <input
                            type="text"
                            placeholder="Cari artikel..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <button className="btn-primary"><FaPlus /> Artikel Baru</button>
                </div>

                <div className="admin-article-grid">
                    {filteredArticles.map(article => (
                        <div key={article.id} className="admin-article-card">
                            <div className="card-icon-wrapper">
                                <FaBook />
                            </div>
                            <div className="card-content">
                                <h3>{article.title}</h3>
                                <span className={`category-tag category-${article.category.split(' ')[0].toLowerCase()}`}>
                                    {article.category}
                                </span>
                                <p>Deskripsi singkat tentang {article.title.toLowerCase()}...</p>
                                <div className="card-footer">
                                    <span className="date-author">{article.date} - {article.author}</span>
                                    <div className="card-actions">
                                        <button className="btn-card-edit"><FaPen /> Edit</button>
                                        <button 
                                            className="btn-card-delete"
                                            onClick={() => handleDeleteArticle(article.id, article.title)}
                                        >
                                            <FaTrash />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AdminArtikelEdukasi;