import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import Layouts
import MainLayout from './components/mainlayout';
import AdminLayout from './components/AdminLayout';

// Import Halaman Pengguna (User)
import LandingPage from './pages/landingpage';
import LoginPage from './pages/Login';
import RegisterPage from './pages/Register';
import Dashboard from './pages/dashboard';
import MonitoringSensor from './pages/monitoringsensor';
import GisHeatmap from './pages/GisHeatmap';
import KontrolPerangkat from './pages/kontrolperangkat';
import Notifikasi from './pages/notifikasi';
import ArtikelEdukasi from './pages/artikeledukasi';
import Statistik from './pages/statistik';
import DbSuara from './pages/dbsuara';
import ProfilePage from './pages/profile';

// Import Halaman Admin
import DashboardAdmin from './pages/dashboardadmin';
import ManajemenUser from './pages/ManajemenUser';
import ValidasiLaporan from './pages/ValidasiLaporan';
import PerangkatIoT from './pages/PerangkatIoT';
import AdminArtikelEdukasi from './pages/AdminArtikelEdukasi';
import GisGlobal from './pages/AdminGIS';
import AdminStatistik from './pages/AdminStatistik';
import PengaturanSistem from './pages/PengaturanSistem';
import AdminNotifikasi from './pages/AdminNotifikasi';
import AdminProfile from './pages/AdminProfile';

function App() {
  return (
    <Router>
      <Routes>
        {/* Rute tanpa layout */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        
        {/* Rute Pengguna (dilindungi oleh MainLayout) */}
        <Route path="/dashboard" element={<MainLayout><Dashboard /></MainLayout>} />
        <Route path="/monitoring-sensor" element={<MainLayout><MonitoringSensor /></MainLayout>} />
        <Route path="/gis-heatmap" element={<MainLayout><GisHeatmap /></MainLayout>} />
        <Route path="/kontrol-perangkat" element={<MainLayout><KontrolPerangkat /></MainLayout>} />
        <Route path="/notifikasi" element={<MainLayout><Notifikasi /></MainLayout>} />
        <Route path="/artikel-edukasi" element={<MainLayout><ArtikelEdukasi /></MainLayout>} />
        <Route path="/statistik" element={<MainLayout><Statistik /></MainLayout>} />
        <Route path="/db-suara" element={<MainLayout><DbSuara /></MainLayout>} />
        <Route path="/profile" element={<MainLayout><ProfilePage /></MainLayout>} />
        
        {/* Rute Admin (dilindungi oleh AdminLayout) */}
        
        {/* === INI YANG DIPERBAIKI ===
          Path diubah dari "/admin" menjadi "/admin/dashboard"
          agar sesuai dengan perintah navigate('/admin/dashboard') dari Login.jsx
        =========================== */}
        <Route path="/admin/dashboard" element={<AdminLayout><DashboardAdmin /></AdminLayout>} />
        
        <Route path="/admin/manajemen-user" element={<AdminLayout><ManajemenUser /></AdminLayout>} />
        <Route path="/admin/validasi-laporan" element={<AdminLayout><ValidasiLaporan /></AdminLayout>} />
        <Route path="/admin/perangkat-iot" element={<AdminLayout><PerangkatIoT /></AdminLayout>} />
        <Route path="/admin/artikel-edukasi" element={<AdminLayout><AdminArtikelEdukasi /></AdminLayout>} />
        <Route path="/admin/gis-global" element={<AdminLayout><GisGlobal /></AdminLayout>} />
        <Route path="/admin/statistik" element={<AdminLayout><AdminStatistik /></AdminLayout>} />
        <Route path="/admin/pengaturan-sistem" element={<AdminLayout><PengaturanSistem /></AdminLayout>} />
        <Route path="/admin/notifikasi" element={<AdminLayout><AdminNotifikasi /></AdminLayout>} />
        <Route path="/admin/profile" element={<AdminLayout><AdminProfile /></AdminLayout>} />

      </Routes>
    </Router>
  );
}

export default App;