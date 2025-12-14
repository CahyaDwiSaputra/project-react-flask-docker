import React, { useState, useEffect } from 'react'; // 1. Import useEffect
import './css/dashboard.css';
import './css/profile.css';
import { FaUserCircle, FaMapMarkerAlt, FaEnvelope, FaPhone, FaPen, FaUser, FaTractor, FaChartArea } from 'react-icons/fa';

// 2. Kita tidak pakai initialProfileData lagi, kita akan buat state kosong
const ProfilePage = () => {
    // 3. Buat state untuk menampung profil, awalnya kosong
    const [profile, setProfile] = useState({
        // Beri nilai default "Loading..."
        fullName: 'Loading...',
        email: 'Loading...',
        phone: 'Loading...',
        role: 'Pengguna',
        address: 'Belum diatur',
        bio: 'Bio belum ditambahkan.',
        landName: 'Belum diatur',
        landSize: '0 Hektar',
        landLocation: 'Belum diatur',
        deviceCount: 0,
        activeDays: 0,
        landArea: 0,
    });

    // 4. Gunakan useEffect untuk mengambil data dari localStorage saat halaman dimuat
    useEffect(() => {
        // Ambil data user dari localStorage
        const userString = localStorage.getItem('user');
        
        if (userString) {
            // Ubah string JSON menjadi objek
            const userData = JSON.parse(userString);

            // 5. Set state 'profile' dengan data dari localStorage
            // Data yang tidak ada (spt 'address') akan diisi nilai default
            setProfile(prevProfile => ({
                ...prevProfile, // Ambil semua nilai default
                
                // Timpa dengan data yang kita PUNYA dari localStorage
                fullName: userData.fullName,
                email: userData.email,
                phone: userData.phone,
                
                // (Nantinya, data 'address', 'bio', 'landName' 
                // juga harus diambil dari database)
            }));
        }
        // Kita tidak perlu 'else' (melempar ke login)
        // karena 'mainlayout.jsx' sudah melakukannya.
    }, []); // [] berarti 'jalankan ini satu kali saat halaman dimuat'

    // 6. Sisa kode JSX Anda tidak perlu diubah sama sekali
    // Dia akan otomatis menampilkan data dari state 'profile'
    return (
        <section>
            <div className="profile-header">
                <h1>Profil Pengguna</h1>
                <button className="btn-edit-profile">
                    <FaPen />
                    <span>Edit Profil</span>
                </button>
            </div>
            <p className="profile-subtitle">Kelola informasi profil dan detail akun Anda.</p>

            <div className="profile-grid">
                {/* Left Column */}
                <div className="profile-card-left">
                    <div className="avatar-section">
                        <FaUserCircle className="profile-avatar" />
                        <h2>{profile.fullName}</h2>
                        <p>{profile.role}</p>
                    </div>
                    <div className="contact-info">
                        <p><FaEnvelope /> {profile.email}</p>
                        <p><FaPhone /> {profile.phone}</p>
                        <p><FaMapMarkerAlt /> {profile.landLocation}</p>
                    </div>
                </div>

                {/* Right Column */}
                <div className="profile-details-right">
                    <div className="info-card">
                        <div className="info-header">
                            <FaUser className="info-icon" />
                            <h3>Informasi Pribadi</h3>
                        </div>
                        <div className="info-grid">
                            <div>
                                <label>Nama Lengkap</label>
                                <p>{profile.fullName}</p>
                            </div>
                            <div>
                                <label>Email</label>
                                <p>{profile.email}</p>
                            </div>
                            <div>
                                <label>Nomor Telepon</label>
                                <p>{profile.phone}</p>
                            </div>
                            <div>
                                <label>Role</label>
                                <p>{profile.role}</p>
                            </div>
                            <div className="info-full-width">
                                <label>Alamat</label>
                                <p>{profile.address}</p>
                            </div>
                            <div className="info-full-width">
                                <label>Bio</label>
                                <p>{profile.bio}</p>
                            </div>
                        </div>
                    </div>

                    <div className="info-card">
                        <div className="info-header">
                            <FaTractor className="info-icon" />
                            <h3>Informasi Lahan</h3>
                        </div>
                        <div className="info-grid">
                            <div>
                                <label>Nama Lahan</label>
                                <p>{profile.landName}</p>
                            </div>
                            <div>
                                <label>Luas Lahan</label>
                                <p>{profile.landSize}</p>
                            </div>
                            <div className="info-full-width">
                                <label>Lokasi Lahan</label>
                                <p>{profile.landLocation}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Statistics Section */}
            <div className="stats-card">
                 <div className="info-header">
                    <FaChartArea className="info-icon" />
                    <h3>Statistik Akun</h3>
                </div>
                <div className="stats-grid">
                    <div className="stat-item">
                        <span>{profile.deviceCount}</span>
                        <label>Perangkat Aktif</label>
                    </div>
                    <div className="stat-item">
                        <span>{profile.activeDays}</span>
                        <label>Hari Aktif</label>
                    </div>
                    <div className="stat-item">
                        <span>{profile.landArea}</span>
                        <label>Hektar Sawah</label>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProfilePage;