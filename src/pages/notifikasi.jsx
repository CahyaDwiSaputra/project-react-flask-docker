import React, { useState } from 'react';
import { FaInfoCircle, FaExclamationTriangle, FaBug, FaBatteryHalf, FaTrash } from 'react-icons/fa';
import './css/dashboard.css';
import './css/notifikasi.css';

const initialNotifications = [
    { id: 1, type: 'kritis', icon: 'bug', title: 'Hama Tikus Terdeteksi', detail: 'Sensor IOT-001 mendeteksi aktivitas tikus di Sawah A1.', time: '5 menit yang lalu', unread: true },
    { id: 2, type: 'kritis', icon: 'battery', title: 'Baterai Rendah', detail: 'IOT-003 memiliki baterai 15%. Harap segera diganti.', time: '15 menit yang lalu', unread: true },
    { id: 3, type: 'kritis', icon: 'bug', title: 'Hama Wereng Terdeteksi', detail: 'Sensor IOT-004 mendeteksi hama wereng di Sawah B2.', time: '1 jam yang lalu', unread: false },
    { id: 4, type: 'normal', icon: 'warning', title: 'Kondisi Abnormal', detail: 'Suhu di IOT-004 mencapai 35°C, melebihi batas normal.', time: '2 jam yang lalu', unread: false },
    { id: 5, type: 'normal', icon: 'info', title: 'Perangkat Online', detail: 'IOT-002 kembali online dan berfungsi normal.', time: '3 jam yang lalu', unread: false },
    { id: 6, type: 'kritis', icon: 'bug', title: 'Hama Tikus Terdeteksi', detail: 'Sensor IOT-005 mendeteksi aktivitas tikus di Sawah C1.', time: '4 jam yang lalu', unread: false },
    { id: 7, type: 'normal', icon: 'info', title: 'Update Sistem', detail: 'Sistem telah diperbarui ke versi 2.1.0.', time: '5 jam yang lalu', unread: false },
    { id: 8, type: 'normal', icon: 'warning', title: 'Kelembaban Tinggi', detail: 'IOT-002 melaporkan kelembaban 85%, di atas normal.', time: '6 jam yang lalu', unread: false },
];

const Notifikasi = () => {
    const [notifications, setNotifications] = useState(initialNotifications);
    const [activeFilter, setActiveFilter] = useState('Semua');

    // Menghitung data untuk summary cards
    const totalNotif = notifications.length;
    const unreadCount = notifications.filter(n => n.unread).length;
    const criticalCount = notifications.filter(n => n.type === 'kritis').length;

    // Menyaring notifikasi berdasarkan filter yang aktif
    const filteredNotifications = notifications.filter(n => {
        if (activeFilter === 'Kritis') return n.type === 'kritis';
        if (activeFilter === 'Normal') return n.type === 'normal';
        return true; // Untuk 'Semua'
    });

    const getIcon = (iconName) => {
        switch (iconName) {
            case 'bug': return <FaBug />;
            case 'battery': return <FaBatteryHalf />;
            case 'warning': return <FaExclamationTriangle />;
            case 'info': return <FaInfoCircle />;
            default: return <FaInfoCircle />;
        }
    };

    return (
        <section>
            <div className="notification-header">
                <h1>Notifikasi</h1>
                <button className="btn-delete-all"><FaTrash /> Hapus Semua</button>
            </div>

            <div className="summary-cards-notif">
                <div className="summary-card-notif">
                    <span>Total Notifikasi</span>
                    <strong>{totalNotif}</strong>
                </div>
                <div className="summary-card-notif">
                    <span>Belum Dibaca</span>
                    <strong>{unreadCount}</strong>
                </div>
                <div className="summary-card-notif critical">
                    <span>Kritis</span>
                    <strong>{criticalCount}</strong>
                </div>
            </div>

            <div className="filter-tabs">
                <button 
                    className={activeFilter === 'Semua' ? 'active' : ''}
                    onClick={() => setActiveFilter('Semua')}
                >
                    Semua ({totalNotif})
                </button>
                <button 
                    className={activeFilter === 'Kritis' ? 'active' : ''}
                    onClick={() => setActiveFilter('Kritis')}
                >
                    Kritis ({criticalCount})
                </button>
                <button 
                    className={activeFilter === 'Normal' ? 'active' : ''}
                    onClick={() => setActiveFilter('Normal')}
                >
                    Normal ({totalNotif - criticalCount})
                </button>
            </div>

            <div className="notification-list">
                {filteredNotifications.map(notif => (
                    <div key={notif.id} className="notification-item">
                        <div className={`icon-wrapper icon-${notif.type}`}>
                            {getIcon(notif.icon)}
                        </div>
                        <div className="notification-content">
                            <div className="notification-content-header">
                                <h4>{notif.title}</h4>
                                {notif.type === 'kritis' && <span className="tag-kritis">Kritis</span>}
                            </div>
                            <p>{notif.detail}</p>
                            <span>{notif.time}</span>
                        </div>
                        <button className="btn-delete-item"><FaTrash /></button>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Notifikasi;