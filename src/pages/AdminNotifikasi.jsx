import React, { useState } from 'react';
import './css/dashboard.css';
import './css/dashboardadmin.css'; // Kita pakai ulang style kartu ringkasan
import './css/AdminNotifikasi.css'; // Style khusus halaman ini
import { FaBell, FaExclamationTriangle, FaExclamationCircle, FaCheckDouble, FaTrash, FaWifi, FaExclamation } from 'react-icons/fa';

// Data awal notifikasi (nanti bisa dari API)
const initialNotifications = [
    { id: 1, type: 'prioritas', icon: 'bug', title: 'Laporan Hama Baru', detail: 'Laporan hama wereng coklat dari Petani Budi Santoso perlu validasi.', time: '5 menit yang lalu', unread: true },
    { id: 2, type: 'prioritas', icon: 'offline', title: 'Perangkat IoT Offline', detail: 'Sensor Ultrasonic ID-001 di Sawah Blok A tidak merespon sejak 10 menit lalu.', time: '10 menit yang lalu', unread: true },
    { id: 3, type: 'normal', icon: 'user', title: 'User Baru Terdaftar', detail: 'Siti Aminah (Penyuluh) telah terdaftar di sistem.', time: '1 jam yang lalu', unread: true },
    { id: 4, type: 'normal', icon: 'user', title: 'User Baru Terdaftar', detail: 'Ahmad Hidayat (Petani) telah terdaftar di sistem.', time: '2 jam yang lalu', unread: true },
    { id: 5, type: 'prioritas', icon: 'bug', title: 'Laporan Hama Baru', detail: 'Laporan hama tikus dari Petani Dewi Lestari perlu validasi.', time: '3 jam yang lalu', unread: false },
];

const AdminNotifikasi = () => {
    const [notifications, setNotifications] = useState(initialNotifications);
    const [activeFilter, setActiveFilter] = useState('Semua');

    // Menghitung data untuk summary cards
    const totalNotif = notifications.length;
    const unreadCount = notifications.filter(n => n.unread).length;
    const priorityCount = notifications.filter(n => n.type === 'prioritas').length;
    const readCount = totalNotif - unreadCount;

    // Menyaring notifikasi berdasarkan filter yang aktif
    const filteredNotifications = notifications.filter(n => {
        if (activeFilter === 'Belum Dibaca') return n.unread;
        if (activeFilter === 'Sudah Dibaca') return !n.unread;
        return true; // Untuk 'Semua'
    });

    const getIcon = (iconName) => {
        switch (iconName) {
            case 'bug': return <FaExclamationCircle />;
            case 'offline': return <FaWifi />;
            default: return <FaBell />;
        }
    };

    return (
        <section>
            <div className="notif-header-admin">
                <div>
                    <h1>Notifikasi</h1>
                    <p>Kelola semua notifikasi sistem</p>
                </div>
                <div className="header-actions-admin">
                    <button className="btn-secondary-admin"><FaCheckDouble /> Tandai Semua Dibaca</button>
                    <button className="btn-danger-outline"><FaTrash /> Hapus yang Sudah Dibaca</button>
                </div>
            </div>

            {/* -- SUMMARY CARDS -- */}
            <div className="admin-summary-grid">
                <div className="admin-summary-card">
                    <div className="summary-icon-wrapper icon-notif-total"><FaBell /></div>
                    <div className="summary-text">
                        <span className="summary-label">Total Notifikasi</span>
                        <span className="summary-value">{totalNotif}</span>
                    </div>
                </div>
                <div className="admin-summary-card">
                    <div className="summary-icon-wrapper icon-notif-unread"><FaExclamation /></div>
                    <div className="summary-text">
                        <span className="summary-label">Belum Dibaca</span>
                        <span className="summary-value">{unreadCount}</span>
                    </div>
                </div>
                <div className="admin-summary-card">
                    <div className="summary-icon-wrapper icon-notif-priority"><FaExclamationTriangle /></div>
                    <div className="summary-text">
                        <span className="summary-label">Prioritas Tinggi</span>
                        <span className="summary-value">{priorityCount}</span>
                    </div>
                </div>
            </div>

            {/* -- FILTER TABS -- */}
            <div className="filter-tabs-admin">
                <button 
                    className={activeFilter === 'Semua' ? 'active' : ''}
                    onClick={() => setActiveFilter('Semua')}
                >
                    Semua ({totalNotif})
                </button>
                <button 
                    className={activeFilter === 'Belum Dibaca' ? 'active' : ''}
                    onClick={() => setActiveFilter('Belum Dibaca')}
                >
                    Belum Dibaca ({unreadCount})
                </button>
                <button 
                    className={activeFilter === 'Sudah Dibaca' ? 'active' : ''}
                    onClick={() => setActiveFilter('Sudah Dibaca')}
                >
                    Sudah Dibaca ({readCount})
                </button>
            </div>

            {/* -- NOTIFICATION LIST -- */}
            <div className="notification-list-admin">
                {filteredNotifications.map(notif => (
                    <div key={notif.id} className={`notif-item-admin ${notif.unread ? 'unread' : ''}`}>
                        <div className={`notif-icon-wrapper ${notif.type === 'prioritas' ? 'priority' : 'normal'}`}>
                            {getIcon(notif.icon)}
                        </div>
                        <div className="notif-content-admin">
                            <h4>{notif.title}</h4>
                            <p>{notif.detail}</p>
                            <span>{notif.time}</span>
                        </div>
                        <div className="notif-actions-admin">
                            {notif.unread && <button className="btn-action-notif">Tandai Dibaca</button>}
                            <button className="btn-action-icon"><FaTrash /></button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default AdminNotifikasi;