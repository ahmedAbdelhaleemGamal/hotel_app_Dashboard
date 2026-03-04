import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, Loader2, Flower2, AlertCircle } from 'lucide-react';

// Default credentials (used if none stored yet in localStorage)
const DEFAULT_EMAIL = 'admin@blendhotels.com';
const DEFAULT_PASSWORD = 'Admin@1234';

const LoginPage = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        setTimeout(() => {
            // Load credentials from localStorage, fall back to defaults
            const storedEmail = localStorage.getItem('admin_email') || DEFAULT_EMAIL;
            const storedPassword = localStorage.getItem('admin_password') || DEFAULT_PASSWORD;

            if (email === storedEmail && password === storedPassword) {
                localStorage.setItem('isAuthenticated', 'true');
                window.location.href = '/';
            } else {
                setError('Invalid email or password. Please try again.');
                setIsLoading(false);
            }
        }, 1000);
    };

    return (
        <div style={styles.container}>
            <div style={styles.loginBox}>
                {/* Logo */}
                <div style={styles.header}>
                    <div style={styles.logoRow}>
                        <Flower2 size={36} color="#A68B50" strokeWidth={1.5} />
                        <h1 style={styles.logoText}>Blend Hotels</h1>
                    </div>
                    <p style={styles.subtitle}>Admin Portal · Sign In</p>
                </div>

                <form onSubmit={handleLogin} style={styles.form}>
                    {/* Error */}
                    {error && (
                        <div style={styles.errorBox}>
                            <AlertCircle size={16} color="#C62828" />
                            <span>{error}</span>
                        </div>
                    )}

                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Email Address</label>
                        <div style={styles.inputWrapper}>
                            <Mail size={18} style={styles.icon} />
                            <input
                                type="email"
                                placeholder="admin@blendhotels.com"
                                style={styles.input}
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Password</label>
                        <div style={styles.inputWrapper}>
                            <Lock size={18} style={styles.icon} />
                            <input
                                type={showPassword ? 'text' : 'password'}
                                placeholder="••••••••"
                                style={styles.input}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                style={styles.eyeBtn}
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>

                    {/* Hint */}
                    <div style={styles.hint}>
                        <span>Default: <strong>admin@blendhotels.com</strong> / <strong>Admin@1234</strong></span>
                    </div>

                    <button type="submit" style={styles.loginBtn} disabled={isLoading}>
                        {isLoading
                            ? <><Loader2 size={20} style={styles.spinner} /> Signing in...</>
                            : 'Sign In'
                        }
                    </button>
                </form>

                <div style={styles.footer}>
                    <p style={styles.footerText}>© 2026 Blend Hotels Management System</p>
                </div>
            </div>
        </div>
    );
};

const styles = {
    container: {
        height: '100vh', width: '100vw',
        background: 'linear-gradient(135deg, #1A1A2E 0%, #16213E 50%, #0F3460 100%)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        backgroundImage: 'radial-gradient(circle at 20% 30%, rgba(166,139,80,0.18) 0%, transparent 50%)',
    },
    loginBox: {
        backgroundColor: '#FFFFFF', padding: '52px 48px', borderRadius: '24px',
        width: '100%', maxWidth: '460px',
        boxShadow: '0 32px 64px rgba(0,0,0,0.4)',
        display: 'flex', flexDirection: 'column', gap: '32px',
    },
    header: { textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'center' },
    logoRow: { display: 'flex', alignItems: 'center', gap: '10px' },
    logoText: { fontSize: '28px', fontWeight: '600', color: '#A68B50', fontFamily: "'Playfair Display', serif" },
    subtitle: { fontSize: '14px', fontWeight: '500', color: '#999', letterSpacing: '1px', marginTop: '4px' },
    form: { display: 'flex', flexDirection: 'column', gap: '20px' },
    errorBox: {
        display: 'flex', alignItems: 'center', gap: '8px',
        backgroundColor: '#FEECEC', border: '1px solid rgba(198,40,40,0.3)',
        borderRadius: '10px', padding: '12px 16px',
        fontSize: '14px', color: '#C62828', fontWeight: '500',
    },
    inputGroup: { display: 'flex', flexDirection: 'column', gap: '8px' },
    label: { fontSize: '14px', fontWeight: '700', color: '#333' },
    inputWrapper: { position: 'relative', display: 'flex', alignItems: 'center' },
    icon: { position: 'absolute', left: '14px', color: '#999' },
    input: {
        width: '100%', height: '52px',
        paddingLeft: '44px', paddingRight: '44px',
        borderRadius: '12px', border: '1.5px solid #E0E0E0',
        fontSize: '15px', outline: 'none', backgroundColor: '#FAFAFA',
        boxSizing: 'border-box',
        transition: 'border-color 0.2s',
    },
    eyeBtn: { position: 'absolute', right: '14px', color: '#999', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' },
    hint: { fontSize: '13px', color: '#999', textAlign: 'center', backgroundColor: '#F9F7F2', borderRadius: '8px', padding: '10px', lineHeight: '1.6' },
    loginBtn: {
        backgroundColor: '#A68B50', color: '#FFF', height: '56px',
        borderRadius: '12px', fontSize: '16px', fontWeight: '700',
        border: 'none', cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
        marginTop: '4px', transition: 'background 0.2s',
    },
    spinner: { animation: 'spin 1s linear infinite' },
    footer: { textAlign: 'center' },
    footerText: { fontSize: '12px', color: '#BBB' },
};

export default LoginPage;
