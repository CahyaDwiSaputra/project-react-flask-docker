import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FcGoogle } from 'react-icons/fc';
import './css/Auth.css';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate(); // Inisialisasi hook useNavigate

    // ==========================================================
    // FUNGSI HANDLELOGIN YANG SUDAH DIPERBAIKI
    // ==========================================================
    const handleLogin = async (event) => {
        event.preventDefault(); 
        
        const data_login = {
            email: email,
            password: password
        };

        try {
            // 1. Mengirim data ke API Flask
            const response = await fetch('http://127.0.0.1:5000/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data_login),
            });

            const data = await response.json();

            // 2. Cek jika respons-nya sukses (OK)
            if (response.ok) {
                alert(data.message); // "Login berhasil"
                
                // 'data.user' sekarang berisi: 
                // { fullName: '...', email: '...', phone: '...', role: 'admin' }
                const user = data.user;

                // 3. Simpan data user ke localStorage
                localStorage.setItem('user', JSON.stringify(user));

                // 4. LOGIKA PENTING: Pengecekan Role (Peran)
                if (user.role === 'admin') {
                    // Jika role-nya 'admin', arahkan ke dashboard admin
                    navigate('/admin/dashboard'); 
                } else {
                    // Jika role-nya 'user', arahkan ke dashboard user biasa
                    navigate('/dashboard');
                }

            } else { 
                // Jika respons gagal (misal: status 401)
                alert(data.error); // "Email atau password salah"
            }

        } catch (error) {
            // Jika server Flask mati atau tidak terjangkau
            console.error('Error saat login:', error);
            alert('Tidak bisa terhubung ke server backend.');
        }
    };
    // ==========================================================
    // AKHIR DARI FUNGSI HANDLELOGIN
    // ==========================================================

    return (
        <div className="auth-container">
            <div className="auth-image-panel" style={{ backgroundImage: "url('/assets/logologin.png')" }}>
                {/* Panel gambar di kiri */}
            </div>
            <div className="auth-form-panel">
                <div className="auth-form-content">
                    <div className="auth-logo">
                        <img src="/assets/logoRT.png" alt="RawatTani Logo" />
                    </div>
                    <h2>Selamat Datang Kembali</h2>
                    <p>Silakan masukkan email dan kata sandi Anda.</p>
                    
                    <button className="btn-google">
                        <FcGoogle size={22} />
                        <span>Masuk dengan Google</span>
                    </button>

                    <div className="separator">
                        <span>atau masuk dengan</span>
                    </div>

                    {/* Form akan memanggil handleLogin saat di-submit */}
                    <form onSubmit={handleLogin}>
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
                            <label htmlFor="password">Kata Sandi</label>
                            <input 
                                type="password" 
                                id="password" 
                                placeholder="Masukkan kata sandi Anda"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                        <div className="form-options">
                            <div className="checkbox-group">
                                <input type="checkbox" id="rememberMe" />
                                <label htmlFor="rememberMe">Ingat saya</label>
                            </div>
                            <a href="/" className="forgot-password">Lupa Kata Sandi?</a>
                        </div>
                        <button type="submit" className="btn btn-primary auth-btn">Masuk</button>
                        
                        {/* Baris <Link to="/dashboard"></Link> di bawah ini tidak diperlukan */}
                        {/* <Link to="/dashboard"></Link> */}
                    </form>
                    <p className="auth-footer-link">
                        Belum punya akun? <Link to="/register">Daftar di sini</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;