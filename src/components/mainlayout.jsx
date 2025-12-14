// === 1. TAMBAHKAN 'useEffect' DARI REACT ===
import React, { useState, useEffect } from 'react'; 
import { Link, useNavigate } from 'react-router-dom';
import Sidebar from './sidebar';
import '../pages/css/dashboard.css';
import { FaBell, FaUserCircle, FaBars, FaSignOutAlt } from 'react-icons/fa';

const MainLayout = ({ children }) => {
    const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
    const navigate = useNavigate();

    // === 2. BUAT STATE UNTUK MENYIMPAN NAMA USER ===
    // Kita beri nilai default 'Guest' (Tamu)
    const [userName, setUserName] = useState('Guest');

    // === 3. GUNAKAN useEffect UNTUK MENGAMBIL DATA SAAT KOMPONEN DIMUAT ===
    useEffect(() => {
        // Ambil data user dari localStorage (yang kita simpan saat login)
        const userString = localStorage.getItem('user');
        
        if (userString) {
            // Jika data ada, ubah dari string JSON ke objek
            const user = JSON.parse(userString);
            // Set state dengan nama lengkap user
            setUserName(user.fullName);
        } else {
            // Jika tidak ada data user (belum login),
            // ini adalah "penjaga rute" (route guard)
            // yang melempar user kembali ke halaman login
            alert('Anda harus login terlebih dahulu.');
            navigate('/login'); 
        }
    }, [navigate]); // Array dependency [navigate] agar fungsi ini punya akses ke 'navigate'

    const toggleMobileSidebar = () => {
        setIsMobileSidebarOpen(!isMobileSidebarOpen);
    };

    const closeMobileSidebar = () => {
        setIsMobileSidebarOpen(false);
    };

    // === 4. PERBAIKI FUNGSI LOGOUT ===
    const handleLogout = () => {
        console.log("Logging out...");
        
        // HAPUS data user dari localStorage
        localStorage.removeItem('user');
        
        // Arahkan ke halaman login
        navigate('/login'); 
    };

    return (
        <div className="dashboard-layout">
            <Sidebar isMobileOpen={isMobileSidebarOpen} onClose={closeMobileSidebar} />
            
            {isMobileSidebarOpen && (
                <div className="sidebar-overlay" onClick={toggleMobileSidebar}></div>
            )}

            <main className="dashboard-content">
                <header className="dashboard-header">
                    <button className="sidebar-toggle-btn" onClick={toggleMobileSidebar}>
                        <FaBars />
                    </button>
                    
                    <div className="header-actions">
                        <Link to="/notifikasi" className="header-icon-link">
                            <FaBell className="header-icon" />
                        </Link>
                        
                        {/* === 5. TAMPILKAN NAMA USER DI SINI === */}
                        <Link to="/profile" className="user-profile-link">
                            <div className="user-profile">
                                <FaUserCircle size={36} color="#9CA3AF" />
                                {/* GANTI "Admin" DENGAN VARIABEL STATE 'userName' */}
                                <span>{userName}</span>
                            </div>
                        </Link>

                        {/* Tombol Logout Anda sudah benar memanggil handleLogout */}
                        <button onClick={handleLogout} className="btn-logout" title="Logout">
                            <FaSignOutAlt />
                        </button>
                    </div>
                </header>

                {children}

            </main>
        </div>
    );
};

export default MainLayout;