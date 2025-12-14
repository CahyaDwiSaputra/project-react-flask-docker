import React, { useState } from 'react';
import './css/dashboard.css';
import './css/kontrolperangkat.css';
import { Link } from 'react-router-dom'; // 1. Import Link
import { FaMicrophone, FaPowerOff } from 'react-icons/fa';

const initialDevices = [
    { id: 1, name: 'Ultrasonic A1', location: 'Sawah A1', status: 'Online', battery: '85%', isActive: false, frequency: 40, isScheduled: true },
    { id: 2, name: 'Ultrasonic A2', location: 'Sawah A2', status: 'Online', battery: '92%', isActive: true, frequency: 38, isScheduled: false },
    { id: 3, name: 'Ultrasonic B1', location: 'Sawah B1', status: 'Offline', battery: '15%', isActive: true, frequency: 20, isScheduled: true },
    { id: 4, name: 'Ultrasonic B2', location: 'Sawah B2', status: 'Online', battery: '78%', isActive: false, frequency: 42, isScheduled: true },
    { id: 5, name: 'Ultrasonic C1', location: 'Sawah C1', status: 'Online', battery: '88%', isActive: true, frequency: 40, isScheduled: false },
    { id: 6, name: 'Ultrasonic C2', location: 'Sawah C2', status: 'Online', battery: '91%', isActive: false, frequency: 39, isScheduled: true },
];

const KontrolPerangkat = () => {
    const [devices, setDevices] = useState(initialDevices);

    const handleToggleStatus = (deviceId) => {
        setDevices(currentDevices =>
            currentDevices.map(device =>
                device.id === deviceId ? { ...device, isActive: !device.isActive } : device
            )
        );
    };

    const handleFrequencyChange = (deviceId, newFrequency) => {
        setDevices(currentDevices =>
            currentDevices.map(device =>
                device.id === deviceId ? { ...device, frequency: newFrequency } : device
            )
        );
    };

    const handleToggleSchedule = (deviceId) => {
        setDevices(currentDevices =>
            currentDevices.map(device =>
                device.id === deviceId ? { ...device, isScheduled: !device.isScheduled } : device
            )
        );
    };

    const onlineCount = devices.filter(d => d.status === 'Online').length;

    return (
        <section>
            <div className="page-header">
                <h1>Kontrol Perangkat</h1>
                <span className="online-status">{onlineCount} / {devices.length} Online</span>
            </div>

            <div className="voice-control-card">
                <div className="voice-icon-wrapper">
                    <FaMicrophone />
                </div>
                <div className="voice-text">
                    <h3>Kontrol Suara</h3>
                    <p>Gunakan perintah suara untuk mengatur perangkat secara langsung.</p>
                </div>
                {/* === INI BAGIAN YANG DIPERBAIKI === */}
                <Link to="/db-suara" className="btn-primary">Kelola Suara</Link>
            </div>

            <div className="device-grid">
                {devices.map((device) => (
                    <div key={device.id} className={`device-card ${device.status === 'Offline' ? 'offline' : ''}`}>
                        <div className="device-card-header">
                            <div>
                                <h3>{device.name}</h3>
                                <p>{device.location}</p>
                            </div>
                            <span className={`status-badge ${device.status === 'Online' ? 'status-online' : 'status-offline'}`}>
                                {device.status}
                            </span>
                        </div>
                        
                        <div className="control-group">
                            <label>Status Perangkat</label>
                            <button
                                className={`status-btn ${device.isActive ? 'on' : 'off'}`}
                                onClick={() => handleToggleStatus(device.id)}
                                disabled={device.status === 'Offline'}
                            >
                                {device.isActive ? 'ON' : 'OFF'}
                            </button>
                        </div>

                        <div className="control-group">
                            <label>Frekuensi Ultrasonic <strong>{device.frequency} kHz</strong></label>
                            <input
                                type="range"
                                min="20"
                                max="50"
                                value={device.frequency}
                                className="frequency-slider"
                                onChange={(e) => handleFrequencyChange(device.id, e.target.value)}
                                disabled={device.status === 'Offline'}
                            />
                        </div>

                        <div className="control-group schedule-toggle">
                            <div>
                                <label>Jadwal Otomatis</label>
                                <p>Aktif setiap hari pukul 19:00</p>
                            </div>
                            <div
                                className={`toggle-switch ${device.isScheduled ? 'active' : ''}`}
                                onClick={() => device.status === 'Online' && handleToggleSchedule(device.id)}
                            >
                                <div className="toggle-knob"></div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default KontrolPerangkat;