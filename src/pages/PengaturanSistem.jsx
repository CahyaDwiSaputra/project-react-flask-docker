import React, { useState } from 'react';
import './css/dashboard.css';
import './css/PengaturanSistem.css'; // Style khusus untuk halaman ini
import { FaWhatsapp, FaEnvelope } from 'react-icons/fa';

// Data awal untuk pengaturan
const initialSettings = {
    isWhatsappEnabled: true,
    apiKey: '****************',
    waNumber: '+62 812 3456 7890',
    templatePesan: 'Halo {nama}, ada laporan hama {jenis_hama} di {lokasi}, mohon segera ditindaklanjuti.',
    isEmailEnabled: true,
    smtpHost: 'smtp.gmail.com',
    smtpPort: '587',
    senderEmail: 'admin@rawattani.com', // Asumsi dari desain
};

const PengaturanSistem = () => {
    const [settings, setSettings] = useState(initialSettings);

    // Event handler generik untuk semua input teks
    const handleChange = (e) => {
        const { name, value } = e.target;
        setSettings(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    // Event handler untuk toggle
    const handleToggle = (key) => {
        setSettings(prev => ({
            ...prev,
            [key]: !prev[key],
        }));
    };

    return (
        <section>
            <h1>Pengaturan Sistem</h1>

            {/* -- KARTU INTEGRASI WHATSAPP -- */}
            <div className="admin-card">
                <div className="setting-card-header">
                    <h3><FaWhatsapp /> Integrasi WhatsApp</h3>
                    <div
                        className={`toggle-switch ${settings.isWhatsappEnabled ? 'active' : ''}`}
                        onClick={() => handleToggle('isWhatsappEnabled')}
                    >
                        <div className="toggle-knob"></div>
                    </div>
                </div>
                
                <div className="form-group">
                    <label htmlFor="apiKey">WhatsApp API Key</label>
                    <input
                        type="password"
                        id="apiKey"
                        name="apiKey"
                        value={settings.apiKey}
                        onChange={handleChange}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="waNumber">Nomor WhatsApp Business</label>
                    <input
                        type="text"
                        id="waNumber"
                        name="waNumber"
                        value={settings.waNumber}
                        onChange={handleChange}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="templatePesan">Template Pesan</label>
                    <textarea
                        id="templatePesan"
                        name="templatePesan"
                        rows="3"
                        value={settings.templatePesan}
                        onChange={handleChange}
                    ></textarea>
                </div>
            </div>

            {/* -- KARTU KONFIGURASI EMAIL -- */}
            <div className="admin-card">
                <div className="setting-card-header">
                    <h3><FaEnvelope /> Konfigurasi Email</h3>
                    <div
                        className={`toggle-switch ${settings.isEmailEnabled ? 'active' : ''}`}
                        onClick={() => handleToggle('isEmailEnabled')}
                    >
                        <div className="toggle-knob"></div>
                    </div>
                </div>

                <div className="form-grid-col-2">
                    <div className="form-group">
                        <label htmlFor="smtpHost">SMTP Host</label>
                        <input
                            type="text"
                            id="smtpHost"
                            name="smtpHost"
                            value={settings.smtpHost}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="smtpPort">SMTP Port</label>
                        <input
                            type="text"
                            id="smtpPort"
                            name="smtpPort"
                            value={settings.smtpPort}
                            onChange={handleChange}
                        />
                    </div>
                </div>
                <div className="form-group">
                    <label htmlFor="senderEmail">Email Pengirim</label>
                    <input
                        type="email"
                        id="senderEmail"
                        name="senderEmail"
                        value={settings.senderEmail}
                        onChange={handleChange}
                    />
                </div>
            </div>

            <div className="settings-footer">
                <button className="btn-primary">Simpan Perubahan</button>
            </div>
        </section>
    );
};

export default PengaturanSistem;