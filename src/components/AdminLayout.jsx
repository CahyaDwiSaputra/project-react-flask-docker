// === 1. TAMBAHKAN 'useEffect' DARI REACT ===
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import '../pages/css/dashboard.css';
import '../pages/css/dashboardadmin.css';
// === 2. TAMBAHKAN ICON LOGOUT ===
import { FaBell, FaBars, FaSignOutAlt } from 'react-icons/fa';

const AdminLayout = ({ children }) => {
    const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
    const navigate = useNavigate();

    // === 3. BUAT STATE UNTUK MENYIMPAN NAMA & EMAIL ADMIN ===
    const [adminName, setAdminName] = useState('Memuat...');
    const [adminEmail, setAdminEmail] = useState('Memuat...');

    // === 4. TAMBAHKAN 'PENJAGA' (GUARD) UNTUK ADMIN ===
    useEffect(() => {
        // Ambil data user dari localStorage
        const userString = localStorage.getItem('user');
        
        if (userString) {
            // Jika data ada, ubah dari string JSON ke objek
            const user = JSON.parse(userString);

            // --- INI PENGECEKAN KUNCI ---
            if (user.role !== 'admin') {
                // JIKA YANG LOGIN ADALAH USER BIASA (BUKAN ADMIN)
                alert('Anda tidak memiliki hak akses admin.');
                // Lempar paksa mereka ke dashboard user
                navigate('/dashboard'); 
            } else {
                // JIKA DIA ADALAH ADMIN, set datanya
                setAdminName(user.fullName);
                setAdminEmail(user.email);
            }
        } else {
            // JIKA TIDAK ADA DATA (BELUM LOGIN)
            alert('Anda harus login terlebih dahulu.');
            navigate('/login'); 
        }
    }, [navigate]); // Jalankan ini saat komponen dimuat

    // Fungsi standar untuk toggle sidebar
    const toggleMobileSidebar = () => {
        setIsMobileSidebarOpen(!isMobileSidebarOpen);
    };

    const closeMobileSidebar = () => {
        setIsMobileSidebarOpen(false);
    };

    // === 5. BUAT FUNGSI LOGOUT ===
    const handleLogout = () => {
        // HAPUS data user dari localStorage
        localStorage.removeItem('user');
        // Arahkan ke halaman login
        navigate('/login'); 
    };

    return (
        <div className="dashboard-layout">
            <AdminSidebar isMobileOpen={isMobileSidebarOpen} onClose={closeMobileSidebar} />
            
            {isMobileSidebarOpen && (
                <div className="sidebar-overlay" onClick={toggleMobileSidebar}></div>
            )}

            <main className="dashboard-content">
                <header className="dashboard-header">
                    <button className="sidebar-toggle-btn" onClick={toggleMobileSidebar}>
                        <FaBars />
                    </button>
                    
                    <div className="header-actions">
                        <Link to="/admin/notifikasi" className="notification-wrapper header-icon-link">
                            <FaBell className="header-icon" />
                            <span className="notification-badge">3</span>
                        </Link>
                        
                        {/* === 6. TAMPILKAN DATA ADMIN SECARA DINAMIS === */}
                        <Link to="/admin/profile" className="admin-profile-link">
                            <div className="admin-profile">
                                {/* Ambil 2 huruf pertama dari nama */}
                                <div className="admin-info">
                                    {/* Ganti "Admin User" dengan {adminName} */}
                                    <strong>{adminName}</strong>
                                </div>
                            </div>
                        </Link>
                        {/* ========================================= */}

                        {/* === 7. TAMBAHKAN TOMBOL LOGOUT === */}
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

export default AdminLayout;