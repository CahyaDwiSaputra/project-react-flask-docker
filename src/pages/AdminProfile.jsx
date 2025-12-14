import React, { useState, useEffect } from 'react'; // 1. Tambahkan 'useEffect'
import './css/dashboard.css';
import './css/AdminProfile.css'; 
import { FaUser, FaLock, FaHistory, FaPhone, FaMapMarkerAlt, FaCalendarAlt, FaPen } from 'react-icons/fa';

const AdminProfile = () => {
    // State untuk mengelola tab yang aktif (ini sudah benar)
    const [activeTab, setActiveTab] = useState('profil');

    // 2. Buat state untuk menampung data profil admin
    // Kita beri nilai default sementara data dimuat
    const [profile, setProfile] = useState({
        fullName: 'Memuat...',
        email: 'Memuat...',
        phone: 'Memuat...',
        role: 'Admin',
        location: 'Belum diatur',
        joinDate: 'N/A'
    });

    // 3. Gunakan useEffect untuk mengambil data dari localStorage saat halaman dimuat
    useEffect(() => {
        // Ambil data user dari localStorage
        const userString = localStorage.getItem('user');
        
        if (userString) {
            // Ubah string JSON menjadi objek
            const userData = JSON.parse(userString);

            // 4. Set state 'profile' dengan data dari localStorage
            setProfile(prevProfile => ({
                ...prevProfile, // Ambil semua nilai default (statistik, dll)
                
                // Timpa dengan data yang kita PUNYA dari localStorage
                fullName: userData.fullName,
                email: userData.email,
                phone: userData.phone,
                role: userData.role === 'admin' ? 'Super Admin' : userData.role, // Ubah 'admin' jadi 'Super Admin'
                
                // (Nantinya, data 'location' dan 'joinDate' 
                // juga harus diambil dari database)
            }));
        }
        // Kita tidak perlu 'else' (melempar ke login)
        // karena AdminLayout.jsx (seharusnya) sudah melakukannya.
    }, []); // [] berarti 'jalankan ini satu kali saat halaman dimuat'

    return (
        <section>
            <h1>Profil Admin</h1>
            <p className="profile-subtitle">Kelola informasi profil dan keamanan akun</p>

            <div className="admin-profile-layout">
                {/* -- KOLOM KIRI -- */}
                {/* Data di sini sekarang dinamis */}
                <aside className="profile-sidebar-card">
                    <div className="avatar-wrapper">
                        {/* Ambil 2 huruf pertama dari nama */}
                        {profile.fullName.substring(0, 2).toUpperCase()}
                        <button className="avatar-edit-btn"><FaPen /></button>
                    </div>
                    <h2 className="profile-name">{profile.fullName}</h2>
                    <p className="profile-email">{profile.email}</p>
                    <span className="profile-role-tag">{profile.role}</span>
                    
                    <ul className="profile-contact-list">
                        <li><FaPhone /> {profile.phone}</li>
                        <li><FaMapMarkerAlt /> {profile.location}</li>
                        <li><FaCalendarAlt /> Bergabung {profile.joinDate}</li>
                    </ul>

                    <div className="profile-activity-card">
                        <h3>Statistik Aktivitas</h3>
                        <div className="stat-item">
                            <span>Laporan Divalidasi</span>
                            <strong>142</strong>
                        </div>
                        <div className="stat-item">
                            <span>Artikel Dibuat</span>
                            <strong>12</strong>
                        </div>
                    </div>
                </aside>

                {/* -- KOLOM KANAN (TAB) -- */}
                <div className="profile-details-tabs">
                    <nav className="tab-nav">
                        {/* Logika tab Anda sudah benar */}
                        <button 
                            className={`tab-btn ${activeTab === 'profil' ? 'active' : ''}`}
                            onClick={() => setActiveTab('profil')}
                        >
                            <FaUser /> Profil
                        </button>
                        <button 
                            className={`tab-btn ${activeTab === 'keamanan' ? 'active' : ''}`}
                            onClick={() => setActiveTab('keamanan')}
                        >
                            <FaLock /> Keamanan
                        </button>
                        <button 
                            className={`tab-btn ${activeTab === 'aktivitas' ? 'active' : ''}`}
                            onClick={() => setActiveTab('aktivitas')}
                        >
                            <FaHistory /> Aktivitas
                        </button>
                    </nav>

                    <div className="tab-content">
                        {/* -- Konten Tab Profil -- */}
                        {/* Data di form ini sekarang dinamis */}
                        {activeTab === 'profil' && (
                            <div className="tab-pane">
                                <div className="tab-header">
                                    <h3>Informasi Profil</h3>
                                    <button className="btn-primary"><FaPen /> Edit Profil</button>
                                </div>
                                <div className="form-grid-col-2">
                                    <div className="form-group">
                                        <label>Nama Lengkap</label>
                                        <input type="text" value={profile.fullName} readOnly />
                                    </div>
                                    <div className="form-group">
                                        <label>Email</label>
                                        <input type="email" value={profile.email} readOnly />
                                    </div>
                                    <div className="form-group">
                                        <label>Nomor Telepon</label>
                                        <input type="text" value={profile.phone} readOnly />
                                    </div>
                                    <div className="form-group">
                                        <label>Lokasi</label>
                                        <input type="text" value={profile.location} readOnly />
                                    </div>
                                    <div className="form-group">
                                        <label>Role</label>
                                        <input type="text" value={profile.role} readOnly />
                                    </div>
                                    <div className="form-group">
                                        <label>Tanggal Bergabung</label>
                                        <input type="text" value={profile.joinDate} readOnly />
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* -- Konten Tab Keamanan -- */}
                        {/* (Tidak ada perubahan di sini, sudah benar) */}
                        {activeTab === 'keamanan' && (
                            <div className="tab-pane">
                                <div className="tab-header">
                                    <h3>Ubah Password</h3>
                                --------------------
                                </div>
                                <div className="form-group">
                                    <label>Password Saat Ini</label>
                                    <input type="password" />
                                </div>
                                <div className="form-group">
                                    <label>Password Baru</label>
                                    <input type="password" />
                                </div>
                                <div className="form-group">
                                    <label>Konfirmasi Password Baru</label>
                                    <input type="password" />
                                </div>
                                <button className="btn-primary">Simpan Perubahan</button>
                            </div>
                        )}

                        {/* -- Konten Tab Aktivitas -- */}
                        {/* (Tidak ada perubahan di sini, sudah benar) */}
                        {activeTab === 'aktivitas' && (
                            <div className="tab-pane">
                                <div className="tab-header">
                                    <h3>Log Aktivitas Admin</h3>
                                --------------------
                                </div>
                                <div className="activity-log">
                                    {/* (Logika ini nantinya juga akan dinamis) */}
                                    <div className="log-item">
                                        <p>Anda telah memvalidasi <strong>3 laporan hama</strong>.</p>
                                        <span>5 menit yang lalu</span>
                                    </div>
                                    <div className="log-item">
                                        <p>Anda telah menghapus pengguna <strong>Dedi Kurniawan</strong>.</p>
                                        <span>1 jam yang lalu</span>
                                    </div>
                                    <div className="log-item">
                                        <p>Anda telah login ke sistem.</p>
                                        <span>2 jam yang lalu</span>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AdminProfile;