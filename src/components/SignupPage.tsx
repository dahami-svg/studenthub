import React, { useState } from 'react';
import { BookOpen, Eye, EyeOff, Flame, GraduationCap, Loader2, Sparkles, UserPlus } from 'lucide-react';

interface SignupPageProps {
    onSignup: (name: string, email: string, password: string, university: string) => void;
    onGoToLogin: () => void;
}

const COURSES = ['CS101', 'BIO202', 'MATH301', 'PHYS150', 'ECON110', 'ENG204'];
const UNIVERSITIES = ['Stanford University', 'MIT', 'Harvard University', 'UC Berkeley', 'Princeton University', 'Other'];

export function SignupPage({ onSignup, onGoToLogin }: SignupPageProps) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [university, setUniversity] = useState('');
    const [major, setMajor] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [step, setStep] = useState<1 | 2>(1);

    const inputStyle = {
        background: 'rgba(30,41,59,0.8)',
        border: '1px solid rgba(99,102,241,0.25)',
        borderRadius: '12px',
        padding: '14px 16px',
        color: '#f1f5f9',
        fontSize: '15px',
        outline: 'none',
        width: '100%',
        boxSizing: 'border-box' as const,
        transition: 'border-color 0.2s',
    };

    const labelStyle = {
        fontSize: '13px', fontWeight: 600 as const, color: '#94a3b8', letterSpacing: '0.3px',
    };

    const handleStep1 = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        if (!name.trim() || !email.trim() || !university || !major.trim()) {
            setError('Please fill in all fields.');
            return;
        }
        setStep(2);
    };

    const handleStep2 = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        if (!password || !confirmPassword) {
            setError('Please fill in all fields.');
            return;
        }
        if (password.length < 6) {
            setError('Password must be at least 6 characters.');
            return;
        }
        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }
        setIsLoading(true);
        await new Promise(r => setTimeout(r, 1200));
        setIsLoading(false);
        onSignup(name, email, password, university);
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
                position: 'absolute', top: '15%', right: '15%', width: '380px', height: '380px',
                background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)',
                pointerEvents: 'none', borderRadius: '50%',
            }} />
            <div style={{
                position: 'absolute', bottom: '10%', left: '10%', width: '320px', height: '320px',
                background: 'radial-gradient(circle, rgba(99,102,241,0.1) 0%, transparent 70%)',
                pointerEvents: 'none', borderRadius: '50%',
            }} />

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', maxWidth: '480px', gap: '28px', position: 'relative', zIndex: 1 }}>

                {/* Logo */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                        width: '60px', height: '60px', borderRadius: '16px',
                        background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        boxShadow: '0 0 28px rgba(99,102,241,0.5)',
                    }}>
                        <BookOpen size={30} color="#ffffff" />
                    </div>
                    <div style={{ textAlign: 'center' }}>
                        <h1 style={{ margin: 0, fontSize: '26px', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.5px' }}>
                            StudyHub
                            <span style={{
                                marginLeft: '8px', fontSize: '11px', fontWeight: 700, letterSpacing: '1.5px',
                                color: '#6366f1', background: 'rgba(99,102,241,0.15)', padding: '2px 8px',
                                borderRadius: '6px', verticalAlign: 'middle',
                            }}>ACADEMIC</span>
                        </h1>
                        <p style={{ margin: '4px 0 0', fontSize: '13px', color: '#94a3b8' }}>Join 50,000+ students learning smarter</p>
                    </div>
                </div>

                {/* Card */}
                <div style={{
                    width: '100%',
                    background: 'rgba(15, 23, 42, 0.85)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(99,102,241,0.2)',
                    borderRadius: '24px',
                    padding: '40px',
                    boxShadow: '0 25px 60px rgba(0,0,0,0.4), 0 0 0 1px rgba(99,102,241,0.1)',
                }}>
                    {/* Header & Step indicator */}
                    <div style={{ marginBottom: '28px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <div>
                                <h2 style={{ margin: 0, fontSize: '22px', fontWeight: 700, color: '#f1f5f9' }}>
                                    {step === 1 ? 'Create your account' : 'Set your password'}
                                </h2>
                                <p style={{ margin: '6px 0 0', fontSize: '13px', color: '#64748b' }}>
                                    {step === 1 ? 'Step 1 of 2 — Profile details' : 'Step 2 of 2 — Secure your account'}
                                </p>
                            </div>
                            {/* Step pills */}
                            <div style={{ display: 'flex', gap: '6px', paddingTop: '4px' }}>
                                {[1, 2].map(s => (
                                    <div key={s} style={{
                                        width: s === step ? '24px' : '8px', height: '8px', borderRadius: '4px',
                                        background: s <= step ? 'linear-gradient(90deg,#6366f1,#8b5cf6)' : 'rgba(99,102,241,0.2)',
                                        transition: 'all 0.3s ease',
                                    }} />
                                ))}
                            </div>
                        </div>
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

                    {/* Step 1 */}
                    {step === 1 && (
                        <form onSubmit={handleStep1} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <div style={{ display: 'flex', gap: '14px' }}>
                                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                    <label style={labelStyle}>Full Name</label>
                                    <input
                                        id="signup-name"
                                        type="text"
                                        value={name}
                                        onChange={e => setName(e.target.value)}
                                        placeholder="Alex Johnson"
                                        style={inputStyle}
                                        onFocus={e => (e.target.style.borderColor = '#6366f1')}
                                        onBlur={e => (e.target.style.borderColor = 'rgba(99,102,241,0.25)')}
                                    />
                                </div>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                <label style={labelStyle}>University Email</label>
                                <input
                                    id="signup-email"
                                    type="email"
                                    value={email}
                                    onChange={e => setEmail(e.target.value)}
                                    placeholder="you@university.edu"
                                    style={inputStyle}
                                    onFocus={e => (e.target.style.borderColor = '#6366f1')}
                                    onBlur={e => (e.target.style.borderColor = 'rgba(99,102,241,0.25)')}
                                />
                            </div>

                            <div style={{ display: 'flex', gap: '14px' }}>
                                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                    <label style={labelStyle}>University</label>
                                    <select
                                        id="signup-university"
                                        value={university}
                                        onChange={e => setUniversity(e.target.value)}
                                        style={{ ...inputStyle, appearance: 'none' as any, cursor: 'pointer' }}
                                        onFocus={e => (e.target.style.borderColor = '#6366f1')}
                                        onBlur={e => (e.target.style.borderColor = 'rgba(99,102,241,0.25)')}
                                    >
                                        <option value="" style={{ background: '#0f172a' }}>Select university</option>
                                        {UNIVERSITIES.map(u => (
                                            <option key={u} value={u} style={{ background: '#0f172a' }}>{u}</option>
                                        ))}
                                    </select>
                                </div>
                                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                    <label style={labelStyle}>Major</label>
                                    <input
                                        id="signup-major"
                                        type="text"
                                        value={major}
                                        onChange={e => setMajor(e.target.value)}
                                        placeholder="Computer Science"
                                        style={inputStyle}
                                        onFocus={e => (e.target.style.borderColor = '#6366f1')}
                                        onBlur={e => (e.target.style.borderColor = 'rgba(99,102,241,0.25)')}
                                    />
                                </div>
                            </div>

                            <button
                                id="signup-next"
                                type="submit"
                                style={{
                                    background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                                    border: 'none', borderRadius: '12px', padding: '14px',
                                    color: '#ffffff', fontSize: '15px', fontWeight: 700,
                                    cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    gap: '10px', marginTop: '6px',
                                    boxShadow: '0 4px 20px rgba(99,102,241,0.4)',
                                    transition: 'all 0.2s',
                                }}
                            >
                                <GraduationCap size={20} />
                                Continue to Password
                            </button>
                        </form>
                    )}

                    {/* Step 2 */}
                    {step === 2 && (
                        <form onSubmit={handleStep2} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {/* Account info summary */}
                            <div style={{
                                background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.2)',
                                borderRadius: '12px', padding: '14px 16px',
                                fontSize: '13px', color: '#94a3b8', lineHeight: '1.6',
                            }}>
                                <span style={{ color: '#6366f1', fontWeight: 600 }}>{name}</span> · {email}<br />
                                <span>{university} · {major}</span>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                <label style={labelStyle}>Password</label>
                                <div style={{ position: 'relative' }}>
                                    <input
                                        id="signup-password"
                                        type={showPassword ? 'text' : 'password'}
                                        value={password}
                                        onChange={e => setPassword(e.target.value)}
                                        placeholder="Min 6 characters"
                                        style={{ ...inputStyle, paddingRight: '48px' }}
                                        onFocus={e => (e.target.style.borderColor = '#6366f1')}
                                        onBlur={e => (e.target.style.borderColor = 'rgba(99,102,241,0.25)')}
                                    />
                                    <button type="button" onClick={() => setShowPassword(p => !p)} style={{
                                        position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)',
                                        background: 'none', border: 'none', cursor: 'pointer', color: '#64748b', padding: 0, display: 'flex', alignItems: 'center',
                                    }}>
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                                {/* Strength bar */}
                                {password && (
                                    <div style={{ display: 'flex', gap: '4px', marginTop: '4px' }}>
                                        {[1, 2, 3, 4].map(i => {
                                            const strength = password.length < 6 ? 1 : password.length < 8 ? 2 : /[A-Z]/.test(password) && /[0-9]/.test(password) ? 4 : 3;
                                            return (
                                                <div key={i} style={{
                                                    flex: 1, height: '3px', borderRadius: '2px',
                                                    background: i <= strength ? i <= 1 ? '#ef4444' : i <= 2 ? '#f97316' : i <= 3 ? '#eab308' : '#22c55e' : 'rgba(99,102,241,0.15)',
                                                    transition: 'all 0.3s',
                                                }} />
                                            );
                                        })}
                                    </div>
                                )}
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                <label style={labelStyle}>Confirm Password</label>
                                <div style={{ position: 'relative' }}>
                                    <input
                                        id="signup-confirm-password"
                                        type={showConfirm ? 'text' : 'password'}
                                        value={confirmPassword}
                                        onChange={e => setConfirmPassword(e.target.value)}
                                        placeholder="Repeat your password"
                                        style={{
                                            ...inputStyle, paddingRight: '48px',
                                            borderColor: confirmPassword && confirmPassword !== password ? 'rgba(239,68,68,0.5)' : confirmPassword && confirmPassword === password ? 'rgba(34,197,94,0.5)' : 'rgba(99,102,241,0.25)',
                                        }}
                                        onFocus={e => (e.target.style.borderColor = '#6366f1')}
                                        onBlur={e => (e.target.style.borderColor = confirmPassword !== password ? 'rgba(239,68,68,0.5)' : confirmPassword ? 'rgba(34,197,94,0.5)' : 'rgba(99,102,241,0.25)')}
                                    />
                                    <button type="button" onClick={() => setShowConfirm(p => !p)} style={{
                                        position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)',
                                        background: 'none', border: 'none', cursor: 'pointer', color: '#64748b', padding: 0, display: 'flex', alignItems: 'center',
                                    }}>
                                        {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '12px', marginTop: '4px' }}>
                                <button
                                    type="button"
                                    onClick={() => { setStep(1); setError(''); }}
                                    style={{
                                        flex: 1, background: 'rgba(30,41,59,0.6)', border: '1px solid rgba(99,102,241,0.2)',
                                        borderRadius: '12px', padding: '14px', color: '#94a3b8', fontSize: '14px', fontWeight: 600,
                                        cursor: 'pointer', transition: 'all 0.2s',
                                    }}
                                >
                                    ← Back
                                </button>
                                <button
                                    id="signup-submit"
                                    type="submit"
                                    disabled={isLoading}
                                    style={{
                                        flex: 2,
                                        background: isLoading ? 'rgba(99,102,241,0.5)' : 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                                        border: 'none', borderRadius: '12px', padding: '14px',
                                        color: '#ffffff', fontSize: '15px', fontWeight: 700,
                                        cursor: isLoading ? 'not-allowed' : 'pointer',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                                        boxShadow: isLoading ? 'none' : '0 4px 20px rgba(99,102,241,0.4)',
                                        transition: 'all 0.2s',
                                    }}
                                >
                                    {isLoading ? <Loader2 size={20} style={{ animation: 'spin 1s linear infinite' }} /> : <UserPlus size={20} />}
                                    {isLoading ? 'Creating Account...' : 'Create Account'}
                                </button>
                            </div>
                        </form>
                    )}

                    {/* Login link */}
                    <p style={{ textAlign: 'center', marginTop: '28px', fontSize: '14px', color: '#64748b', margin: '28px 0 0' }}>
                        Already have an account?{' '}
                        <button
                            id="goto-login"
                            type="button"
                            onClick={onGoToLogin}
                            style={{ background: 'none', border: 'none', color: '#6366f1', fontWeight: 600, cursor: 'pointer', fontSize: '14px', padding: 0 }}
                        >
                            Sign in
                        </button>
                    </p>
                </div>

                {/* Stats */}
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
