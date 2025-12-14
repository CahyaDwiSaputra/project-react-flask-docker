import React, { useState } from 'react';
import './css/dashboard.css';
import './css/AdminGIS.css'; // Style khusus untuk halaman ini
import { FaFilter, FaChevronDown, FaMapMarkerAlt, FaWifi } from 'react-icons/fa';

// Data statis untuk sidebar (nanti bisa dari API)
const validatedReports = [
    { id: 1, location: 'Sawah Desa Makmur', tags: ['Tikus', 'Tinggi'], date: '2025-10-05' },
    { id: 2, location: 'Kebun Padi Sejahtera', tags: ['Wereng', 'Sedang'], date: '2025-10-05' },
    { id: 3, location: 'Lahan Pertanian Maju', tags: ['Tikus', 'Tinggi'], date: '2025-10-04' },
];

const onlineDevices = [
    { id: 1, name: 'Ultrasonic Sawah A', status: 'Online' },
    { id: 2, name: 'Ultrasonic Sawah B', status: 'Online' },
    { id: 3, name: 'Ultrasonic Lahan D', status: 'Online' },
];

const GisGlobal = () => {
    const [wilayahFilter, setWilayahFilter] = useState('Semua Wilayah');
    const [hamaFilter, setHamaFilter] = useState('Semua Hama');

    return (
        <section>
            <h1>GIS Global</h1>
            
            <div className="gis-global-layout">
                {/* -- Kolom Peta Utama -- */}
                <div className="admin-card map-container">
                    <div className="map-header">
                        <button className="btn-filter"><FaFilter /> Filter</button>
                        <select
                            className="filter-dropdown"
                            value={wilayahFilter}
                            onChange={(e) => setWilayahFilter(e.target.value)}
                        >
                            <option>Semua Wilayah</option>
                            <option>Jawa Barat</option>
                            <option>Jawa Tengah</option>
                            <option>Jawa Timur</option>
                        </select>
                        <select
                            className="filter-dropdown"
                            value={hamaFilter}
                            onChange={(e) => setHamaFilter(e.target.value)}
                        >
                            <option>Semua Hama</option>
                            <option>Tikus</option>
                            <option>Wereng</option>
                        </select>
                    </div>
                    <div className="map-placeholder">
                        [Peta Interaktif Global Akan Tampil di Sini]
                        {/* Ikon-ikon di peta bisa ditambahkan di sini nanti */}
                    </div>
                    <button className="btn-legenda">Legenda</button>
                </div>

                {/* -- Sidebar Kanan -- */}
                <aside className="gis-global-sidebar">
                    <div className="admin-card">
                        <h3>Laporan Tervalidasi</h3>
                        <div className="list-wrapper">
                            {validatedReports.map(report => (
                                <div key={report.id} className="list-item">
                                    <FaMapMarkerAlt className="item-icon" />
                                    <div className="item-content">
                                        <strong>{report.location}</strong>
                                        <div className="tag-group">
                                            {report.tags.map(tag => (
                                                <span key={tag} className={`tag tag-${tag.toLowerCase()}`}>{tag}</span>
                                            ))}
                                        </div>
                                        <span className="date">{report.date}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="admin-card">
                        <h3>Perangkat IoT</h3>
                        <div className="list-wrapper">
                            {onlineDevices.map(device => (
                                <div key={device.id} className="list-item">
                                    <FaWifi className="item-icon" />
                                    <div className="item-content">
                                        <strong>{device.name}</strong>
                                        <span className="tag tag-online">{device.status}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </aside>
            </div>
        </section>
    );
};

export default GisGlobal;