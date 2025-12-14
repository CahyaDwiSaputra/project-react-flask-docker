import React, { useState } from 'react';
import './css/dashboard.css'; // Menggunakan ulang style dasar
import './css/statistik.css'; // Style khusus untuk halaman ini
import { FaChartLine, FaBolt, FaThumbsUp, FaRegClock, FaChevronDown } from 'react-icons/fa';

// Daftar bulan untuk dropdown
const months = ['September 2025', 'Agustus 2025', 'Juli 2025', 'Juni 2025', 'Mei 2025'];

const Statistik = () => {
    const [selectedMonth, setSelectedMonth] = useState('September 2025');
    // State untuk mengelola visibilitas dropdown
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    // Event handler untuk membuka/menutup dropdown
    const handleDropdownToggle = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    // Event handler untuk memilih bulan baru
    const handleMonthSelect = (month) => {
        setSelectedMonth(month);
        setIsDropdownOpen(false); // Menutup dropdown setelah memilih
    };

    return (
        <section>
            <div className="page-header">
                <h1>Statistik</h1>
                {/* --- Wrapper untuk Dropdown --- */}
                <div className="month-selector-wrapper">
                    <div className="month-selector" onClick={handleDropdownToggle}>
                        {selectedMonth} <FaChevronDown className={`chevron-icon ${isDropdownOpen ? 'open' : ''}`} />
                    </div>
                    {/* Menu dropdown akan muncul jika isDropdownOpen bernilai true */}
                    {isDropdownOpen && (
                        <div className="month-dropdown">
                            {months.map((month) => (
                                <div 
                                    key={month} 
                                    className="dropdown-item" 
                                    onClick={() => handleMonthSelect(month)}
                                >
                                    {month}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* -- SUMMARY CARDS -- */}
            <div className="stats-summary-grid">
                <div className="stat-card">
                    <div className="stat-header">
                        <span>Total Deteksi Hama</span>
                        <FaChartLine className="stat-icon" />
                    </div>
                    <div className="stat-body">
                        <span className="stat-value">156</span>
                        <span className="stat-change positive">+12% dari bulan lalu</span>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-header">
                        <span>Perangkat Aktif</span>
                        <FaBolt className="stat-icon" />
                    </div>
                    <div className="stat-body">
                        <span className="stat-value">5 / 6</span>
                        <span className="stat-detail">83% uptime</span>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-header">
                        <span>Efektivitas</span>
                        <FaThumbsUp className="stat-icon" />
                    </div>
                    <div className="stat-body">
                        <span className="stat-value">78%</span>
                        <span className="stat-detail_positive">Sangat Baik</span>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-header">
                        <span>Jam Operasi</span>
                        <FaRegClock className="stat-icon" />
                    </div>
                    <div className="stat-body">
                        <span className="stat-value">342</span>
                        <span className="stat-detail">Bulan ini</span>
                    </div>
                </div>
            </div>

            {/* -- CHART GRID -- */}
            <div className="stats-chart-grid">
                <div className="chart-card-stat">
                    <h3>Deteksi Hama per Minggu</h3>
                    <div className="chart-placeholder">[Grafik Batang Deteksi Hama]</div>
                </div>
                <div className="chart-card-stat">
                    <h3>Efektivitas Ultrasonic</h3>
                    <div className="chart-placeholder">[Grafik Donat Efektivitas]</div>
                </div>
                <div className="chart-card-stat">
                    <h3>Aktivitas Perangkat Harian</h3>
                    <div className="chart-placeholder">[Grafik Garis Aktivitas]</div>
                </div>
                <div className="chart-card-stat">
                    <h3>Perbandingan Bulanan</h3>
                    <div className="chart-placeholder">[Grafik Batang Perbandingan]</div>
                </div>
            </div>
            
            {/* -- BOTTOM SUMMARY -- */}
            <div className="bottom-summary-card">
                <h3>Ringkasan Statistik</h3>
                <div className="bottom-summary-grid">
                    <div className="bottom-summary-item">
                        <label>Rata-rata Deteksi/Hari</label>
                        <span>5.2</span>
                    </div>
                    <div className="bottom-summary-item">
                        <label>Waktu Respon Rata-rata</label>
                        <span>2.3 menit</span>
                    </div>
                    <div className="bottom-summary-item">
                        <label>Penghematan Biaya</label>
                        <span>Rp 2.5 Jt</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Statistik;