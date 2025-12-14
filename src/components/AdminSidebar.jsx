import React from 'react';
import { NavLink } from 'react-router-dom';
// Import ikon yang relevan untuk admin
import { FaTachometerAlt, FaUsers, FaClipboardCheck, FaCogs, FaBook, FaGlobe, FaChartBar, FaWrench, FaSignOutAlt } from 'react-icons/fa';

// Props isMobileOpen dan onClose sama seperti sidebar biasa
const AdminSidebar = ({ isMobileOpen, onClose }) => {
  return (
    <aside className={`sidebar ${isMobileOpen ? 'mobile-active' : ''}`}>
      <div className="sidebar-header">
        <img src="/assets/logoRT.png" alt="RawatTani Logo" className="logo-full" />
      </div>
      <nav className="sidebar-nav">
        <ul>
            {/* Menu khusus Admin */}
            <li><NavLink to="/admin" end onClick={onClose} className={({ isActive }) => (isActive ? 'active' : '')}><FaTachometerAlt /><span>Dashboard</span></NavLink></li>
            <li><NavLink to="/admin/manajemen-user" onClick={onClose} className={({ isActive }) => (isActive ? 'active' : '')}><FaUsers /><span>Manajemen User</span></NavLink></li>
            <li><NavLink to="/admin/validasi-laporan" onClick={onClose} className={({ isActive }) => (isActive ? 'active' : '')}><FaClipboardCheck /><span>Validasi Laporan Hama</span></NavLink></li>
            <li><NavLink to="/admin/perangkat-iot" onClick={onClose} className={({ isActive }) => (isActive ? 'active' : '')}><FaCogs /><span>Perangkat IoT</span></NavLink></li>
            <li><NavLink to="/admin/artikel-edukasi" onClick={onClose} className={({ isActive }) => (isActive ? 'active' : '')}><FaBook /><span>Artikel Edukasi</span></NavLink></li>
            <li><NavLink to="/admin/gis-global" onClick={onClose} className={({ isActive }) => (isActive ? 'active' : '')}><FaGlobe /><span>GIS Global</span></NavLink></li>
            <li><NavLink to="/admin/statistik" onClick={onClose} className={({ isActive }) => (isActive ? 'active' : '')}><FaChartBar /><span>Statistik</span></NavLink></li>
            <li><NavLink to="/admin/pengaturan-sistem" onClick={onClose} className={({ isActive }) => (isActive ? 'active' : '')}><FaWrench /><span>Pengaturan Sistem</span></NavLink></li>
        </ul>
        <ul>
            {/* Tombol logout khusus di sidebar admin */}
            <li><NavLink to="/" onClick={onClose}><FaSignOutAlt /><span>Logout</span></NavLink></li>
        </ul>
      </nav>
    </aside>
  );
};

export default AdminSidebar;