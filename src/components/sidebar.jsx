import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
    FaThLarge, FaRss, FaMapMarkedAlt, FaCog, 
    FaBell, FaBook, FaChartBar, FaMicrophone 
} from 'react-icons/fa';

// Ini adalah sidebar.jsx (UNTUK PENGGUNA BIASA)
const Sidebar = ({ isMobileOpen, onClose }) => {
  return (
    <aside className={`sidebar ${isMobileOpen ? 'mobile-active' : ''}`}>
      <div className="sidebar-header">
        <img src="/assets/logoRT.png" alt="RawatTani Logo" className="logo-full" />
      </div>
      <nav className="sidebar-nav">
        <ul>
            {/* Ini adalah menu PENGGUNA BIASA */}
            <li><NavLink to="/dashboard" onClick={onClose} className={({ isActive }) => (isActive ? 'active' : '')}><FaThLarge /><span>Dashboard</span></NavLink></li>
            <li><NavLink to="/monitoring-sensor" onClick={onClose} className={({ isActive }) => (isActive ? 'active' : '')}><FaRss /><span>Monitoring Sensor</span></NavLink></li>
            <li><NavLink to="/gis-heatmap" onClick={onClose} className={({ isActive }) => (isActive ? 'active' : '')}><FaMapMarkedAlt /><span>GIS & Heatmap</span></NavLink></li>
            <li><NavLink to="/kontrol-perangkat" onClick={onClose} className={({ isActive }) => (isActive ? 'active' : '')}><FaCog /><span>Kontrol Perangkat</span></NavLink></li>
            <li><NavLink to="/notifikasi" onClick={onClose} className={({ isActive }) => (isActive ? 'active' : '')}><FaBell /><span>Notifikasi</span></NavLink></li>
            <li><NavLink to="/artikel-edukasi" onClick={onClose} className={({ isActive }) => (isActive ? 'active' : '')}><FaBook /><span>Artikel Edukasi</span></NavLink></li>
            <li><NavLink to="/statistik" onClick={onClose} className={({ isActive }) => (isActive ? 'active' : '')}><FaChartBar /><span>Statistik</span></NavLink></li>
            <li><NavLink to="/db-suara" onClick={onClose} className={({ isActive }) => (isActive ? 'active' : '')}><FaMicrophone /><span>DB Suara</span></NavLink></li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;