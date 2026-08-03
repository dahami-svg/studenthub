import React, { useState } from 'react';
import { BookOpen, Eye, EyeOff, Flame, Loader2, LogIn, Sparkles } from 'lucide-react';

interface LoginPageProps {
    onLogin: (email: string, password: string) => void;
    onGoToSignup: () => void;
}

export function LoginPage({ onLogin, onGoToSignup }: LoginPageProps) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        if (!email || !password) {
            setError('Please fill in all fields.');
            return;
        }
        setIsLoading(true);
        await new Promise(r => setTimeout(r, 1000));
        setIsLoading(false);
        onLogin(email, password);
    };

    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #0a0f1e 0%, #0d1b3e 40%, #0a0f1e 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            fontFamily: "'Inter', 'Segoe UI', sans-serif",
            position: 'relative',
            overflow: 'hidden',
        }}>
            {/* Ambient glows */}
            <div style={{
                position: 'absolute', top: '10%', left: '15%', width: '400px', height: '400px',
                background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)',
                pointerEvents: 'none', borderRadius: '50%',
            }} />
            <div style={{
                position: 'absolute', bottom: '10%', right: '10%', width: '350px', height: '350px',
                background: 'radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)',
                pointerEvents: 'none', borderRadius: '50%',
            }} />
            <div style={{
                position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
                width: '600px', height: '600px',
                background: 'radial-gradient(circle, rgba(59,130,246,0.05) 0%, transparent 70%)',
                pointerEvents: 'none', borderRadius: '50%',
            }} />

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', maxWidth: '460px', gap: '32px', position: 'relative', zIndex: 1 }}>

                {/* Logo */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                        width: '64px', height: '64px', borderRadius: '18px',
                        background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        boxShadow: '0 0 32px rgba(99,102,241,0.5)',
                    }}>
                        <BookOpen size={32} color="#ffffff" />
                    </div>
                    <div style={{ textAlign: 'center' }}>
                        <h1 style={{ margin: 0, fontSize: '28px', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.5px' }}>
                            StudyHub
                            <span style={{
                                marginLeft: '8px', fontSize: '11px', fontWeight: 700, letterSpacing: '1.5px',
                                color: '#6366f1', background: 'rgba(99,102,241,0.15)', padding: '2px 8px',
                                borderRadius: '6px', verticalAlign: 'middle',
                            }}>ACADEMIC</span>
                        </h1>
                        <p style={{ margin: '4px 0 0', fontSize: '14px', color: '#94a3b8' }}>Collaborative Student Network</p>
                    </div>
                </div>

                {/* Card */}
                <div style={{
                    width: '100%',
                    background: 'rgba(15, 23, 42, 0.8)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(99,102,241,0.2)',
                    borderRadius: '24px',
                    padding: '40px',
                    boxShadow: '0 25px 60px rgba(0,0,0,0.4), 0 0 0 1px rgba(99,102,241,0.1)',
                }}>
                    <div style={{ marginBottom: '28px' }}>
                        <h2 style={{ margin: 0, fontSize: '22px', fontWeight: 700, color: '#f1f5f9' }}>Welcome back</h2>
                        <p style={{ margin: '6px 0 0', fontSize: '14px', color: '#64748b' }}>Sign in to continue your study journey</p>
                    </div>

                    {/* Error */}
                    {error && (
                        <div style={{
                            background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)',
                            borderRadius: '12px', padding: '12px 16px', marginBottom: '20px',
                            fontSize: '14px', color: '#f87171',
                        }}>
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                        {/* Email */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            <label style={{ fontSize: '13px', fontWeight: 600, color: '#94a3b8', letterSpacing: '0.3px' }}>Email Address</label>
                            <input
                                id="login-email"
                                type="email"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                placeholder="you@university.edu"
                                required
                                style={{
                                    background: 'rgba(30,41,59,0.8)',
                                    border: '1px solid rgba(99,102,241,0.25)',
                                    borderRadius: '12px',
                                    padding: '14px 16px',
                                    color: '#f1f5f9',
                                    fontSize: '15px',
                                    outline: 'none',
                                    transition: 'border-color 0.2s',
                                    width: '100%',
                                    boxSizing: 'border-box',
                                }}
                                onFocus={e => (e.target.style.borderColor = '#6366f1')}
                                onBlur={e => (e.target.style.borderColor = 'rgba(99,102,241,0.25)')}
                            />
                        </div>

                        {/* Password */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <label style={{ fontSize: '13px', fontWeight: 600, color: '#94a3b8', letterSpacing: '0.3px' }}>Password</label>
                                <button type="button" style={{ background: 'none', border: 'none', fontSize: '13px', color: '#6366f1', cursor: 'pointer', fontWeight: 500, padding: 0 }}>
                                    Forgot password?
                                </button>
                            </div>
                            <div style={{ position: 'relative' }}>
                                <input
                                    id="login-password"
                                    type={showPassword ? 'text' : 'password'}
                                    value={password}
                                    onChange={e => setPassword(e.target.value)}
                                    placeholder="Enter your password"
                                    required
                                    style={{
                                        background: 'rgba(30,41,59,0.8)',
                                        border: '1px solid rgba(99,102,241,0.25)',
                                        borderRadius: '12px',
                                        padding: '14px 48px 14px 16px',
                                        color: '#f1f5f9',
                                        fontSize: '15px',
                                        outline: 'none',
                                        transition: 'border-color 0.2s',
                                        width: '100%',
                                        boxSizing: 'border-box',
                                    }}
                                    onFocus={e => (e.target.style.borderColor = '#6366f1')}
                                    onBlur={e => (e.target.style.borderColor = 'rgba(99,102,241,0.25)')}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(p => !p)}
                                    style={{
                                        position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)',
                                        background: 'none', border: 'none', cursor: 'pointer', color: '#64748b', padding: 0,
                                        display: 'flex', alignItems: 'center',
                                    }}
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        {/* Submit */}
                        <button
                            id="login-submit"
                            type="submit"
                            disabled={isLoading}
                            style={{
                                background: isLoading ? 'rgba(99,102,241,0.5)' : 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                                border: 'none',
                                borderRadius: '12px',
                                padding: '15px',
                                color: '#ffffff',
                                fontSize: '15px',
                                fontWeight: 700,
                                cursor: isLoading ? 'not-allowed' : 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '10px',
                                marginTop: '4px',
                                transition: 'all 0.2s',
                                boxShadow: isLoading ? 'none' : '0 4px 20px rgba(99,102,241,0.4)',
                            }}
                        >
                            {isLoading ? <Loader2 size={20} style={{ animation: 'spin 1s linear infinite' }} /> : <LogIn size={20} />}
                            {isLoading ? 'Signing in...' : 'Sign In to StudyHub'}
                        </button>
                    </form>

                    {/* Divider */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', margin: '24px 0' }}>
                        <div style={{ flex: 1, height: '1px', background: 'rgba(99,102,241,0.15)' }} />
                        <span style={{ fontSize: '13px', color: '#475569' }}>or</span>
                        <div style={{ flex: 1, height: '1px', background: 'rgba(99,102,241,0.15)' }} />
                    </div>

                    {/* Social placeholder */}
                    <button
                        type="button"
                        style={{
                            width: '100%', background: 'rgba(30,41,59,0.6)', border: '1px solid rgba(99,102,241,0.2)',
                            borderRadius: '12px', padding: '13px', color: '#94a3b8', fontSize: '14px', fontWeight: 500,
                            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                            transition: 'all 0.2s',
                        }}
                        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(99,102,241,0.5)'; (e.currentTarget as HTMLElement).style.color = '#f1f5f9'; }}
                        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(99,102,241,0.2)'; (e.currentTarget as HTMLElement).style.color = '#94a3b8'; }}
                    >
                        <Sparkles size={18} />
                        Continue with University SSO
                    </button>

                    {/* Sign up link */}
                    <p style={{ textAlign: 'center', marginTop: '28px', fontSize: '14px', color: '#64748b', margin: '28px 0 0' }}>
                        Don't have an account?{' '}
                        <button
                            id="goto-signup"
                            type="button"
                            onClick={onGoToSignup}
                            style={{ background: 'none', border: 'none', color: '#6366f1', fontWeight: 600, cursor: 'pointer', fontSize: '14px', padding: 0 }}
                        >
                            Create account
                        </button>
                    </p>
                </div>

                {/* Stats row */}
                <div style={{ display: 'flex', gap: '24px', justifyContent: 'center' }}>
                    {[
                        { icon: <Flame size={15} color="#f97316" />, label: '50K+ Students' },
                        { icon: <Sparkles size={15} color="#6366f1" />, label: 'Gemini AI Powered' },
                        { icon: <BookOpen size={15} color="#22c55e" />, label: '200K+ Study Notes' },
                    ].map((item, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#64748b' }}>
                            {item.icon}
                            <span>{item.label}</span>
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
      `}</style>
        </div>
    );
}
