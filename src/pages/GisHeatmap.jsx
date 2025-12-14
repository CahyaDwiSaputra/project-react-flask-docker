import React, { useState } from 'react';
// Hapus import yang berhubungan dengan layout
import './css/dashboard.css';
import './css/GisHeatmap.css';
import { FaFilter, FaCalendarAlt, FaToggleOn, FaToggleOff } from 'react-icons/fa';

const GisHeatmap = () => {
    // State untuk toggle di kontrol layer
    const [toggles, setToggles] = useState({
        hamaTikus: true,
        hamaWereng: true,
        lokasiSensor: true,
    });

    const handleToggle = (toggleName) => {
        setToggles(prev => ({ ...prev, [toggleName]: !prev[toggleName] }));
    };

    return (
        <section>
            <h1>GIS & Heatmap</h1>
            
            <div className="gis-layout">
                {/* Kolom Peta Heatmap (Utama) */}
                <div className="heatmap-container card-style">
                    <div className="heatmap-header">
                        <h3>Peta Heatmap Hama</h3>
                        <div className="heatmap-filters">
                            <button className="btn-filter"><FaFilter /> Filter</button>
                            <button className="btn-filter"><FaCalendarAlt /> Hari Ini</button>
                        </div>
                    </div>
                    <div className="heatmap-placeholder">
                        [Peta Interaktif Akan Tampil di Sini]
                        <div className="legend">
                            <strong>Intensitas Hama:</strong>
                            <div><span className="dot" style={{backgroundColor: '#EF4444'}}></span> Tinggi</div>
                            <div><span className="dot" style={{backgroundColor: '#F59E0B'}}></span> Sedang</div>
                            <div><span className="dot" style={{backgroundColor: '#FBBF24'}}></span> Rendah</div>
                            <br/>
                            <div><span className="dot" style={{backgroundColor: '#10B981'}}></span> Sensor IoT</div>
                        </div>
                    </div>
                </div>

                {/* Kolom Samping (Kontrol & Laporan) */}
                <aside className="gis-sidebar">
                    <div className="kontrol-layer card-style">
                        <h3>Kontrol Layer</h3>
                        <div className="toggle-item" onClick={() => handleToggle('hamaTikus')}>
                            <span>Hama Tikus</span>
                            {toggles.hamaTikus ? <FaToggleOn className="toggle-icon on" /> : <FaToggleOff className="toggle-icon off" />}
                        </div>
                        <div className="toggle-item" onClick={() => handleToggle('hamaWereng')}>
                            <span>Hama Wereng</span>
                            {toggles.hamaWereng ? <FaToggleOn className="toggle-icon on" /> : <FaToggleOff className="toggle-icon off" />}
                        </div>
                        <div className="toggle-item" onClick={() => handleToggle('lokasiSensor')}>
                            <span>Lokasi Sensor</span>
                            {toggles.lokasiSensor ? <FaToggleOn className="toggle-icon on" /> : <FaToggleOff className="toggle-icon off" />}
                        </div>
                    </div>

                    <div className="laporan-hama card-style">
                        <h3>Laporan Hama Terbaru</h3>
                        <div className="laporan-item">
                            <div className="laporan-header">
                                <h4>Sawah A1</h4>
                                <span className="tag tag-tinggi">Tinggi</span>
                            </div>
                            <p className="laporan-detail">29 Sep 2025, 08:30</p>
                            <p className="laporan-jenis">Tikus</p>
                        </div>
                        <div className="laporan-item">
                            <div className="laporan-header">
                                <h4>Sawah B2</h4>
                                <span className="tag tag-sedang">Sedang</span>
                            </div>
                            <p className="laporan-detail">29 Sep 2025, 09:15</p>
                            <p className="laporan-jenis">Wereng</p>
                        </div>
                        <div className="laporan-item">
                            <div className="laporan-header">
                                <h4>Sawah A2</h4>
                                <span className="tag tag-rendah">Rendah</span>
                            </div>
                            <p className="laporan-detail">28 Sep 2025, 14:20</p>
                            <p className="laporan-jenis">Tikus</p>
                        </div>
                    </div>
                </aside>
            </div>
        </section>
    );
};

export default GisHeatmap;