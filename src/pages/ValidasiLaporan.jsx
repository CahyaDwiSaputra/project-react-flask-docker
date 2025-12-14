import React, { useState } from 'react';
import './css/dashboard.css';
import './css/ValidasiLaporan.css';
import { FaSearch, FaCheck, FaTimes } from 'react-icons/fa';

// Data awal laporan (nanti bisa dari API)
const initialReports = [
    { id: 1, location: 'Sawah Desa Makmur, Blok A', pest: 'Tikus', time: '2025-10-05 14:30', reporter: 'Budi Santoso', status: 'Pending' },
    { id: 2, location: 'Kebun Padi Sejahtera', pest: 'Wereng', time: '2025-10-05 10:15', reporter: 'Siti Aminah', status: 'Pending' },
    { id: 3, location: 'Lahan Pertanian Maju', pest: 'Tikus', time: '2025-10-04 16:45', reporter: 'Ahmad Hidayat', status: 'Pending' },
    { id: 4, location: 'Sawah Subur', pest: 'Wereng', time: '2025-10-04 09:20', reporter: 'Dewi Lestari', status: 'Pending' },
    { id: 5, location: 'Area Irigasi Baru', pest: 'Tikus', time: '2025-10-03 11:00', reporter: 'Rahmat Wijaya', status: 'Pending' },
];

const ValidasiLaporan = () => {
    const [reports, setReports] = useState(initialReports);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedReports, setSelectedReports] = useState([]); // Menyimpan ID laporan yang dipilih

    // Event handler untuk memilih/membatalkan pilihan satu laporan
    const handleSelectReport = (reportId) => {
        setSelectedReports(prevSelected => {
            if (prevSelected.includes(reportId)) {
                // Jika sudah ada, hapus dari array
                return prevSelected.filter(id => id !== reportId);
            } else {
                // Jika belum ada, tambahkan ke array
                return [...prevSelected, reportId];
            }
        });
    };

    // Logika untuk menyaring laporan berdasarkan pencarian
    const filteredReports = reports.filter(report =>
        report.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.reporter.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <section>
            <h1>Validasi Laporan Hama</h1>

            <div className="admin-card">
                <div className="validation-header">
                    <div className="search-wrapper">
                        <FaSearch className="search-icon" />
                        <input
                            type="text"
                            placeholder="Cari laporan..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="action-buttons-wrapper">
                        <button className="btn-approve" disabled={selectedReports.length === 0}>
                            <FaCheck /> Setujui ({selectedReports.length})
                        </button>
                        <button className="btn-reject" disabled={selectedReports.length === 0}>
                            <FaTimes /> Tolak ({selectedReports.length})
                        </button>
                    </div>
                </div>

                <div className="table-responsive">
                    <table>
                        <thead>
                            <tr>
                                <th><input type="checkbox" disabled /></th>
                                <th>Lokasi</th>
                                <th>Jenis Hama</th>
                                <th>Waktu</th>
                                <th>Pelapor</th>
                                <th>Status</th>
                                <th>Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredReports.map(report => (
                                <tr key={report.id} className={selectedReports.includes(report.id) ? 'selected' : ''}>
                                    <td>
                                        <input
                                            type="checkbox"
                                            checked={selectedReports.includes(report.id)}
                                            onChange={() => handleSelectReport(report.id)}
                                        />
                                    </td>
                                    <td>{report.location}</td>
                                    <td>
                                        <span className={`hama-tag ${report.pest === 'Tikus' ? 'hama-tikus' : 'hama-wereng'}`}>
                                            {report.pest}
                                        </span>
                                    </td>
                                    <td>{report.time}</td>
                                    <td>{report.reporter}</td>
                                    <td>
                                        <span className="status-tag status-pending">{report.status}</span>
                                    </td>
                                    <td>
                                        <button className="btn-detail">Detail</button>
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

export default ValidasiLaporan;