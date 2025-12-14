import React, { useState } from 'react';
import './css/dashboard.css';
import './css/ManajemenUser.css';
import { FaSearch, FaUserPlus, FaEllipsisV } from 'react-icons/fa';

// Data awal untuk tabel pengguna
const initialUsers = [
    { id: 1, name: 'Budi Santoso', role: 'Petani', email: 'budi@example.com', status: 'Aktif' },
    { id: 2, name: 'Siti Aminah', role: 'Penyuluh', email: 'siti@example.com', status: 'Aktif' },
    { id: 3, name: 'Ahmad Hidayat', role: 'Petani', email: 'ahmad@example.com', status: 'Aktif' },
    { id: 4, name: 'Dewi Lestari', role: 'Petani', email: 'dewi@example.com', status: 'Nonaktif' },
    { id: 5, name: 'Rahmat Wijaya', role: 'Penyuluh', email: 'rahmat@example.com', status: 'Aktif' },
    { id: 6, name: 'Nurul Huda', role: 'Petani', email: 'nurul@example.com', status: 'Aktif' },
];

const ManajemenUser = () => {
    const [users, setUsers] = useState(initialUsers);
    const [searchTerm, setSearchTerm] = useState('');
    const [roleFilter, setRoleFilter] = useState('Semua');

    // Logika untuk menyaring pengguna berdasarkan pencarian dan role
    const filteredUsers = users.filter(user => {
        const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesRole = roleFilter === 'Semua' || user.role === roleFilter;
        return matchesSearch && matchesRole;
    });

    return (
        <section>
            <h1>Manajemen User</h1>

            <div className="admin-card">
                <div className="user-management-header">
                    <div className="search-wrapper">
                        <FaSearch className="search-icon" />
                        <input
                            type="text"
                            placeholder="Cari user..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="filter-wrapper">
                        <select
                            className="role-filter"
                            value={roleFilter}
                            onChange={(e) => setRoleFilter(e.target.value)}
                        >
                            <option value="Semua">Semua Roli</option>
                            <option value="Petani">Petani</option>
                            <option value="Penyuluh">Penyuluh</option>
                        </select>
                        <button className="btn-primary"><FaUserPlus /> Tambah User</button>
                    </div>
                </div>

                <div className="table-responsive">
                    <table>
                        <thead>
                            <tr>
                                <th>Nama</th>
                                <th>Role</th>
                                <th>Email</th>
                                <th>Status</th>
                                <th>Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredUsers.map(user => (
                                <tr key={user.id}>
                                    <td>{user.name}</td>
                                    <td>
                                        <span className={`role-tag ${user.role === 'Petani' ? 'role-petani' : 'role-penyuluh'}`}>
                                            {user.role}
                                        </span>
                                    </td>
                                    <td>{user.email}</td>
                                    <td>
                                        <span className={`status-tag ${user.status === 'Aktif' ? 'status-aktif' : 'status-nonaktif'}`}>
                                            {user.status}
                                        </span>
                                    </td>
                                    <td>
                                        <button className="action-menu-btn"><FaEllipsisV /></button>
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

export default ManajemenUser;