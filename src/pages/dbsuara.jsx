import React, { useState } from 'react';
import './css/dashboard.css'; // Menggunakan ulang style dasar
import './css/dbsuara.css'; // Style khusus untuk halaman ini
import { FaMicrophone, FaPlus, FaVolumeUp, FaPen, FaTrash, FaLightbulb } from 'react-icons/fa';

// Data awal untuk perintah suara (nanti bisa dari API)
const initialCommands = [
    { id: 1, text: 'Nyalakan ultrasonic jam 7 malam', action: 'ON', target: 'Semua Perangkat', time: '19:00', isActive: true },
    { id: 2, text: 'Matikan sensor di sawah A1', action: 'OFF', target: 'IOT-001', time: null, isActive: true },
    { id: 3, text: 'Aktifkan mode otomatis', action: 'AUTO', target: 'Semua Perangkat', time: null, isActive: false },
    { id: 4, text: 'Naikkan frekuensi ke 45 kHz', action: 'FREQUENCY', target: 'IOT-004', time: null, isActive: true },
];

const DbSuara = () => {
    const [commands, setCommands] = useState(initialCommands);

    // Event handler untuk menghapus perintah
    const handleDeleteCommand = (commandId) => {
        // Filter array untuk membuat array baru tanpa item yang dihapus
        setCommands(currentCommands => currentCommands.filter(command => command.id !== commandId));
        alert(`Perintah dengan ID ${commandId} telah dihapus.`);
    };

    return (
        <section>
            <h1>Database Suara (Voice Control)</h1>

            {/* -- KARTU PEREKAM SUARA -- */}
            <div className="record-card">
                <div className="record-icon-wrapper">
                    <FaMicrophone />
                </div>
                <h2>Rekam Perintah Suara</h2>
                <p>Klik tombol mikrofon untuk mulai merekam</p>
            </div>

            {/* -- DAFTAR PERINTAH TERSIMPAN -- */}
            <div className="command-list-card">
                <div className="command-list-header">
                    <h3>Perintah Suara Tersimpan</h3>
                    <button className="btn-primary"><FaPlus /> Tambah Perintah</button>
                </div>
                <div className="command-items-wrapper">
                    {commands.map(command => (
                        <div key={command.id} className="command-item">
                            <div className="command-icon-wrapper">
                                <FaVolumeUp />
                            </div>
                            <div className="command-details">
                                <div className="command-text-header">
                                    <p className="command-text">"{command.text}"</p>
                                    <span className={`status-tag ${command.isActive ? 'active' : 'inactive'}`}>
                                        {command.isActive ? 'Aktif' : 'Tidak Aktif'}
                                    </span>
                                </div>
                                <div className="command-meta">
                                    <span>Aksi: <strong>{command.action}</strong></span>
                                    <span>Perangkat: <strong>{command.target}</strong></span>
                                    {command.time && <span>Waktu: <strong>{command.time}</strong></span>}
                                </div>
                            </div>
                            <div className="command-actions">
                                <button title="Edit"><FaPen /></button>
                                <button title="Hapus" onClick={() => handleDeleteCommand(command.id)}><FaTrash /></button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* -- KARTU TIPS -- */}
            <div className="tips-card">
                <div className="tips-header">
                    <FaLightbulb />
                    <h4>Tips Menggunakan Kontrol Suara</h4>
                </div>
                <ul>
                    <li>Ucapkan perintah dengan jelas dan tidak terburu-buru</li>
                    <li>Gunakan format: "Nyalakan/Matikan [nama perangkat]" atau "Atur [parameter] ke [nilai]"</li>
                    <li>Perintah suara dapat dijadwalkan untuk dieksekusi pada waktu tertentu</li>
                    <li>Pastikan microphone aktif dan tidak ada noise yang mengganggu</li>
                </ul>
            </div>
        </section>
    );
};

export default DbSuara;