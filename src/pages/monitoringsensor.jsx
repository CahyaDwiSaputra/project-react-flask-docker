import React, { useState } from 'react';
// Hapus import yang berhubungan dengan layout
import './css/dashboard.css';
import './css/monitoringsensor.css';
import { FaThermometerHalf, FaTint, FaBug } from 'react-icons/fa';

const initialDeviceData = [
    { id: 'IOT-001', location: 'Sawah A1', temp: '28°C', humidity: '72%', pest: 'Tikus', status: 'Online', battery: '85%', signal: 'Kuat' },
    { id: 'IOT-002', location: 'Sawah A2', temp: '27°C', humidity: '74%', pest: 'Tidak Ada', status: 'Online', battery: '92%', signal: 'Kuat' },
    { id: 'IOT-003', location: 'Sawah B1', temp: '-', humidity: '-', pest: '-', status: 'Offline', battery: '15%', signal: 'Tidak Ada' },
    { id: 'IOT-004', location: 'Sawah B2', temp: '29°C', humidity: '70%', pest: 'Wereng', status: 'Online', battery: '78%', signal: 'Sedang' },
    { id: 'IOT-005', location: 'Sawah C1', temp: '26°C', humidity: '76%', pest: 'Tidak Ada', status: 'Online', battery: '88%', signal: 'Kuat' },
];

const MonitoringSensor = () => {
    const [devices, setDevices] = useState(initialDeviceData);

    return (
        <section>
            <h1>Monitoring Sensor</h1>

            {/* -- KARTU RINGKASAN -- */}
            <div className="summary-grid">
                <div className="summary-card">
                    <FaThermometerHalf className="summary-icon" />
                    <div className="summary-text">
                        <span className="summary-value">28°C</span>
                        <span className="summary-label">Suhu Rata-rata</span>
                    </div>
                </div>
                <div className="summary-card">
                    <FaTint className="summary-icon" />
                    <div className="summary-text">
                        <span className="summary-value">73%</span>
                        <span className="summary-label">Kelembaban Rata-rata</span>
                    </div>
                </div>
                <div className="summary-card">
                    <FaBug className="summary-icon pest" />
                    <div className="summary-text">
                        <span className="summary-value">2</span>
                        <span className="summary-label">Hama Terdeteksi</span>
                    </div>
                </div>
            </div>

            {/* -- GRAFIK -- */}
            <div className="chart-card">
                <h2>Grafik Suhu & Kelembaban</h2>
                <div className="chart-placeholder">
                    [Grafik Suhu & Kelembaban Akan Tampil di Sini]
                </div>
            </div>
            <div className="chart-card">
                <h2>Intensitas Hama Terdeteksi</h2>
                <div className="chart-placeholder">
                    [Grafik Intensitas Hama Akan Tampil di Sini]
                </div>
            </div>
            
            {/* -- TABEL STATUS PERANGKAT -- */}
            <div className="device-table-card">
                <h2>Status Perangkat IoT</h2>
                <div className="table-responsive">
                    <table>
                        <thead>
                            <tr>
                                <th>ID Perangkat</th>
                                <th>Lokasi</th>
                                <th>Suhu</th>
                                <th>Kelembaban</th>
                                <th>Hama</th>
                                <th>Status</th>
                                <th>Baterai</th>
                                <th>Sinyal</th>
                            </tr>
                        </thead>
                        <tbody>
                            {devices.map((device) => (
                                <tr key={device.id}>
                                    <td>{device.id}</td>
                                    <td>{device.location}</td>
                                    <td>{device.temp}</td>
                                    <td>{device.humidity}</td>
                                    <td>
                                        <span className={`hama-tag ${
                                            device.pest === 'Tikus' ? 'hama-tikus' :
                                            device.pest === 'Wereng' ? 'hama-wereng' : ''
                                        }`}>{device.pest}</span>
                                    </td>
                                    <td>
                                        <span className={`status-badge ${
                                            device.status === 'Online' ? 'status-online' : 'status-offline'
                                        }`}>{device.status}</span>
                                    </td>
                                    <td>{device.battery}</td>
                                    <td>{device.signal}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    );
};

export default MonitoringSensor;