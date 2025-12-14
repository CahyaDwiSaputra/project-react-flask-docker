import React, { useState } from 'react';
import './css/dashboard.css';
// Pastikan path ini benar dan nama file SAMA PERSIS
import './css/AdminStatistik.css'; 
import { FaUsers, FaWifi, FaFileAlt, FaBell, FaDownload } from 'react-icons/fa';

const AdminStatistik = () => {
    const [stats, setStats] = useState({
        totalUsers: '1,234',
        userChange: '+12%',
        totalDevices: 87,
        deviceChange: '+5%',
        totalReports: 150,
        reportChange: '+18%',
        sentNotifs: '3,456',
        notifChange: '+25%',
    });

    return (
        <section>
            <div className="stats-header-admin">
                <h1>Statistik</h1>
                <button className="btn-export">
                    <FaDownload /> Export Data
                </button>
            </div>

            <h2 className="section-title">Analitik Sistem</h2>
            
            <div className="admin-stats-card-grid">
                {/* Card 1 */}
                <div className="admin-stat-card">
                    <div className="stat-card-icon-wrapper icon-users"><FaUsers /></div>
                    <div className="stat-card-percentage">{stats.userChange}</div>
                    <div className="stat-card-text">
                        <span className="stat-value">{stats.totalUsers}</span>
                        <span className="stat-label">Total Pengguna</span>
                    </div>
                </div>
                {/* Card 2 */}
                <div className="admin-stat-card">
                    <div className="stat-card-icon-wrapper icon-devices"><FaWifi /></div>
                    <div className="stat-card-percentage">{stats.deviceChange}</div>
                    <div className="stat-card-text">
                        <span className="stat-value">{stats.totalDevices}</span>
                        <span className_ ="stat-label">Total Perangkat IoT</span>
                    </div>
                </div>
                {/* Card 3 */}
                <div className="admin-stat-card">
                    <div className="stat-card-icon-wrapper icon-reports"><FaFileAlt /></div>
                    <div className="stat-card-percentage">{stats.reportChange}</div>
                    <div className="stat-card-text">
                        <span className="stat-value">{stats.totalReports}</span>
                        <span className="stat-label">Total Laporan Hama</span>
                    </div>
                </div>
                {/* Card 4 */}
                <div className="admin-stat-card">
                    <div className="stat-card-icon-wrapper icon-notif"><FaBell /></div>
                    <div className="stat-card-percentage">{stats.notifChange}</div>
                    <div className="stat-card-text">
                        <span className="stat-value">{stats.sentNotifs}</span>
                        <span className="stat-label">Notifikasi Terkirim</span>
                    </div>
                </div>
            </div>
            
            {/* -- CHART GRID (Pastikan class ini benar) -- */}
            <div className="admin-chart-grid-stats">
                <div className="chart-card-admin">
                    <h3>Laporan Hama per Minggu</h3>
                    <div className="chart-placeholder">
                        [Grafik Batang Laporan Hama per Minggu Akan Tampil di Sini]
                    </div>
                </div>
                <div className="chart-card-admin">
                    <h3>Distribusi Jenis Hama</h3>
                    <div className="chart-placeholder">
                        [Grafik Donat Distribusi Jenis Hama Akan Tampil di Sini]
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AdminStatistik;