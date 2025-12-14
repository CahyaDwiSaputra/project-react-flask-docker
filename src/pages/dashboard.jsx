import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaThermometerHalf, FaTint, FaMicrophone } from 'react-icons/fa';

const initialSensorData = [
    { id: 1, name: 'Sensor Sawah A1', status: 'online', value: '85%', temp: '28°C', humidity: '72%', isOn: true },
    { id: 2, name: 'Sensor Sawah A2', status: 'online', value: '92%', temp: '27°C', humidity: '74%', isOn: true },
    { id: 3, name: 'Sensor Sawah B1', status: 'offline', value: '15%', temp: null, humidity: null, isOn: false },
    { id: 4, name: 'Sensor Sawah B2', status: 'online', value: '78%', temp: '29°C', humidity: '70%', isOn: false },
];

const Dashboard = () => {
    const [sensors, setSensors] = useState(initialSensorData);
    const navigate = useNavigate();

    const handleTogglePower = (sensorId) => {
        setSensors(currentSensors => 
            currentSensors.map(sensor => {
                if (sensor.id === sensorId && sensor.status === 'online') {
                    return { ...sensor, isOn: !sensor.isOn };
                }
                return sensor;
            })
        );
    };

    useEffect(() => {
        const userString = localStorage.getItem('user');
        if (!userString) {
            // Jika TIDAK ADA data user (belum login)
            alert('Anda harus login terlebih dahulu!');
            // Tendang kembali ke halaman login
            navigate('/login');
        }
    }, [navigate]);
    
    return (
        <section>
            <h1>Dashboard</h1>
            
            <div className="sensor-cards-grid">
                {sensors.map(sensor => (
                    <div key={sensor.id} className={`sensor-card ${sensor.status}`}>
                        <div className="sensor-card-header">
                            <h3>{sensor.name}</h3>
                            <div className={`status-dot ${sensor.status}`}></div>
                        </div>
                        <div className="sensor-card-main">
                            <span className="sensor-value">{sensor.value}</span>
                            <button 
                                className={`btn-toggle ${sensor.isOn ? 'on' : 'off'}`}
                                onClick={() => handleTogglePower(sensor.id)}
                                disabled={sensor.status === 'offline'}
                            >
                                {sensor.isOn ? 'ON' : 'OFF'}
                            </button>
                        </div>
                        {sensor.status === 'online' && (
                            <div className="sensor-card-details">
                                <div className="detail-item"><FaThermometerHalf /> {sensor.temp}</div>
                                <div className="detail-item"><FaTint /> {sensor.humidity}</div>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <div className="chart-card">
                <h2>Grafik Real-Time Suhu & Kelembaban</h2>
                <div className="chart-placeholder">[Grafik Akan Tampil di Sini]</div>
            </div>

            <div className="action-card">
                <div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
                    <FaMicrophone size={24}/>
                    <div>
                        <h2 style={{margin: 0, fontSize: '1.2rem'}}>Pengatur DB Suara</h2>
                        <p style={{margin: 0, color: '#6B7280'}}>Aktifkan perintah suara untuk kontrol perangkat</p>
                    </div>
                </div>
                {/* === INI BAGIAN YANG DIPERBAIKI === */}
                <Link to="/db-suara" className="btn-primary">Kelola Suara</Link>
            </div>

            <div className="articles-section">
                <div className="articles-header">
                    <h2>Artikel Relevan</h2>
                    <Link to="/artikel-edukasi" className="btn-secondary">Lihat Semua Artikel</Link>
                </div>
                <div className="articles-grid">
                    <div className="article-card">
                        <img src="https://images.unsplash.com/photo-1594495894542-a46cc73e081a?q=80&w=2071" alt="Hama Tikus"/>
                        <div className="article-card-content">
                            <h3>Tips Mengendalikan Hama Tikus</h3>
                            <p>Panduan lengkap menggunakan teknologi ultrasonic.</p>
                        </div>
                    </div>
                    <div className="article-card">
                        <img src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=2070" alt="Teknologi IoT"/>
                        <div className="article-card-content">
                            <h3>Teknologi IoT untuk Pertanian</h3>
                            <p>Manfaatkan sensor untuk monitoring kondisi sawah.</p>
                        </div>
                    </div>
                    <div className="article-card">
                        <img src="https://images.unsplash.com/photo-1563242039-491a53579a4b?q=80&w=2070" alt="Hasil Panen"/>
                        <div className="article-card-content">
                            <h3>Cara Meningkatkan Hasil Panen</h3>
                            <p>Strategi pemupukan dan irigasi yang tepat.</p>
                        </div>
                    </div>
                </div>
            </div>

            <footer className="dashboard-footer">
                <img src="/assets/logoRT.png" alt="Logo" style={{height: '40px'}}/>
                <p>Membantu petani dengan teknologi cerdas untuk pertanian cerdas.</p>
                <div className="social-icons"></div>
                <p>Email: support@rawattani.id</p>
            </footer>
        </section>
    );
};

export default Dashboard;