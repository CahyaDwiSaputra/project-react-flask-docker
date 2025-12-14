import React, { useState } from 'react';
import './css/dashboard.css';
import './css/ManajemenUser.css'; // Kita gunakan ulang style tabel dari ManajemenUser
import './css/PerangkatIoT.css';   // Style khusus untuk halaman ini
import { FaSearch, FaCog, FaTrash } from 'react-icons/fa';

// Data awal untuk perangkat (nanti bisa dari API)
const initialDevices = [
    { id: 1, deviceId: 'IOT-001', name: 'Ultrasonic Sawah A', location: 'Desa Makmur, Blok A', status: 'Online', battery: 85, lastUpdate: '2025-10-05 15:30' },
    { id: 2, deviceId: 'IOT-002', name: 'Ultrasonic Sawah B', location: 'Desa Makmur, Blok B', status: 'Online', battery: 92, lastUpdate: '2025-10-05 15:28' },
    { id: 3, deviceId: 'IOT-003', name: 'Ultrasonic Kebun C', location: 'Kebun Sejahtera', status: 'Offline', battery: 15, lastUpdate: '2025-10-05 10:00' },
    { id: 4, deviceId: 'IOT-004', name: 'Ultrasonic Lahan D', location: 'Lahan Maju', status: 'Online', battery: 68, lastUpdate: '2025-10-05 15:29' },
];

const PerangkatIoT = () => {
    const [devices, setDevices] = useState(initialDevices);
    const [searchTerm, setSearchTerm] = useState('');

    // Event handler untuk menghapus perangkat
    const handleDeleteDevice = (deviceId) => {
        if (window.confirm(`Apakah Anda yakin ingin menghapus perangkat ${deviceId}?`)) {
            setDevices(currentDevices => currentDevices.filter(device => device.deviceId !== deviceId));
        }
    };

    // Logika untuk menyaring perangkat berdasarkan pencarian
    const filteredDevices = devices.filter(device =>
        device.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        device.deviceId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        device.location.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Fungsi untuk menentukan warna level baterai
    const getBatteryColor = (level) => {
        if (level > 70) return 'battery-high';
        if (level > 30) return 'battery-medium';
        return 'battery-low';
    };

    return (
        <section>
            <h1>Perangkat IoT</h1>

            <div className="admin-card">
                <div className="iot-header">
                    <div className="search-wrapper">
                        <FaSearch className="search-icon" />
                        <input
                            type="text"
                            placeholder="Cari perangkat..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                <div className="table-responsive">
                    <table>
                        <thead>
                            <tr>
                                <th>ID Perangkat</th>
                                <th>Nama</th>
                                <th>Lokasi</th>
                                <th>Status</th>
                                <th>Baterai</th>
                                <th>Terakhir Update</th>
                                <th>Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredDevices.map(device => (
                                <tr key={device.id}>
                                    <td>{device.deviceId}</td>
                                    <td>{device.name}</td>
                                    <td>{device.location}</td>
                                    <td>
                                        <span className={`status-badge ${device.status === 'Online' ? 'status-online' : 'status-offline'}`}>
                                            {device.status}
                                        </span>
                                    </td>
                                    <td>
                                        <span className={`battery-level ${getBatteryColor(device.battery)}`}>
                                            {device.battery}%
                                        </span>
                                    </td>
                                    <td>{device.lastUpdate}</td>
                                    <td>
                                        <div className="action-buttons">
                                            <button className="btn-edit" title="Pengaturan"><FaCog /></button>
                                            <button className="btn-delete" title="Hapus" onClick={() => handleDeleteDevice(device.deviceId)}>
                                                <FaTrash />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    );
};

export default PerangkatIoT;