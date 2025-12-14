import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // 1. Import useNavigate
import './css/Auth.css';

const RegisterPage = () => {
    // State untuk setiap input
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const navigate = useNavigate(); // 2. Inisialisasi hook useNavigate

// Event handler untuk form submission
    const handleRegister = async (event) => { // Tambahkan 'async'
        event.preventDefault();
        
        if (password !== confirmPassword) {
            alert("Konfirmasi kata sandi tidak cocok!");
            return;
        }

        // Ini adalah data yang akan dikirim ke Flask
        const data_pendaftaran = { 
            fullName: fullName, 
            email: email, 
            phone: phone, 
            password: password 
        };

        // Mengirim data ke API Flask
        try {
            const response = await fetch('http://127.0.0.1:5000/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data_pendaftaran),
            });

            const data = await response.json();

            if (response.ok) { // Jika status 201 Created
                alert(data.message); // "User berhasil dibuat"
                navigate('/login'); // Arahkan ke halaman login
            } else { // Jika status 409 Conflict atau error lain
                alert(data.error); // "Email sudah terdaftar"
            }

        } catch (error) {
            console.error('Error saat register:', error);
            alert('Tidak bisa terhubung ke server backend.');
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-image-panel" style={{ backgroundImage: "url('/assets/logoregis.png')" }}>
              {/* Panel gambar di kiri */}
            </div>
            <div className="auth-form-panel">
                <div className="auth-form-content">
                    <div className="auth-logo">
                        <img src="/assets/logoRT.png" alt="RawatTani Logo" />
                    </div>
                    <h2>Daftar Akun</h2>
                    <p>Silakan isi data di bawah untuk membuat akun baru.</p>
                    
                    <form onSubmit={handleRegister}>
                        <div className="form-group">
                            <label htmlFor="fullName">Nama Lengkap</label>
                            <input 
                                type="text" 
                                id="fullName" 
                                placeholder="Masukkan nama lengkap Anda"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <input 
                                type="email" 
                                id="email" 
                                placeholder="Masukkan email Anda"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="phone">Nomor Telepon</label>
                            <input 
                                type="tel" 
                                id="phone" 
                                placeholder="Masukkan nomor telepon Anda"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="password">Kata Sandi</label>
                            <input 
                                type="password" 
                                id="password" 
                                placeholder="Buat kata sandi"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="confirmPassword">Konfirmasi Kata Sandi</label>
                            <input 
                                type="password" 
                                id="confirmPassword" 
                                placeholder="Ulangi kata sandi"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required
                            />
                        </div>
                        <div className="checkbox-group" style={{ marginBottom: '20px' }}>
                            <input type="checkbox" id="terms" required />
                            <label htmlFor="terms" style={{ marginBottom: '0', fontWeight: 'normal' }}>
                                Saya setuju dengan Syarat & Ketentuan yang berlaku.
                            </label>
                        </div>
                        <button type="submit" className="btn btn-primary auth-btn">Daftar</button>
                    </form>
                    <p className="auth-footer-link">
                        Sudah punya akun? <Link to="/login">Masuk</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;