import React, { useState } from 'react';
import './css/dashboard.css';      // Menggunakan ulang style dasar
import './css/dashboardadmin.css';  // Style khusus untuk halaman ini
import { FaUsers, FaWifi, FaFileSignature, FaBell } from 'react-icons/fa';

const DashboardAdmin = () => {
    // State untuk menyimpan data statistik
    const [stats, setStats] = useState({
        totalUsers: '1,234',
        onlineDevices: 87,
        pendingReports: 22,
        sentNotifications: '3,458',
    });

    return (
        <section>
            <h1>Dashboard</h1>
            
            {/* -- SUMMARY CARDS -- */}
            <div className="admin-summary-grid">
                <div className="admin-summary-card">
                    <div className="summary-icon-wrapper icon-users">
                        <FaUsers />
                    </div>
                    <div className="summary-text">
                        <span className="summary-label">Total Pengguna Aktif</span>
                        <span className="summary-value">{stats.totalUsers}</span>
                    </div>
                </div>
                <div className="admin-summary-card">
                    <div className="summary-icon-wrapper icon-devices">
                        <FaWifi />
                    </div>
                    <div className="summary-text">
                        <span className="summary-label">Perangkat IoT Online</span>
                        <span className="summary-value">{stats.onlineDevices}</span>
                    </div>
                </div>
                <div className="admin-summary-card">
                    <div className="summary-icon-wrapper icon-reports">
                        <FaFileSignature />
                    </div>
                    <div className="summary-text">
                        <span className="summary-label">Laporan Menunggu Validasi</span>
                        <span className="summary-value">{stats.pendingReports}</span>
                    </div>
                </div>
                <div className="admin-summary-card">
                    <div className="summary-icon-wrapper icon-notif">
                        <FaBell />
                    </div>
                    <div className="summary-text">
                        <span className="summary-label">Notifikasi Terkirim</span>
                        <span className="summary-value">{stats.sentNotifications}</span>
                    </div>
                </div>
            </div>

            {/* -- CHART GRID -- */}
            <div className="admin-chart-grid">
                <div className="chart-card-admin">
                    <h3>Laporan Hama per Minggu</h3>
                    <div className="chart-placeholder">
                        [Grafik Batang Laporan Hama per Minggu Akan Tampil di Sini]
                    </div>
                </div>
                <div className="chart-card-admin">
                    <h3>Heatmap Preview</h3>
                    <div className="chart-placeholder heatmap-preview">
                        <span>Peta Persebaran Hama</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DashboardAdmin;