'use client';

import { useState } from 'react';
import { createContent } from './actions';

export default function AdminPage() {
    // Authentication State
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [authError, setAuthError] = useState('');

    // Portal States
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    // CHANGE YOUR ADMIN PASSWORD HERE
    const ADMIN_PASSWORD = 'Axon@123';

    function handleLogin(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const passwordInput = formData.get('password');

        if (passwordInput === ADMIN_PASSWORD) {
            setIsAuthenticated(true);
            setAuthError('');
        } else {
            setAuthError('Incorrect password. Access denied.');
        }
    }

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setLoading(true);
        setMessage('');

        // 1. Capture the form reference SYNCHRONOUSLY before any 'await'
        const form = event.currentTarget;
        const formData = new FormData(form);

        try {
            await createContent(formData);
            setMessage('Content published successfully!');
            // 2. Use the captured reference to reset the form
            form.reset();
        } catch (error) {
            console.error(error);
            setMessage('Failed to publish content. Please try again.');
        } finally {
            setLoading(false);
        }
    }

    // Common styles for inputs to keep the JSX clean
    const inputStyle = {
        width: '100%',
        padding: '0.75rem',
        backgroundColor: '#0A0A0A',
        border: '1px solid #333333',
        color: '#FFFFFF',
        borderRadius: '4px',
        marginBottom: '1.5rem',
        fontFamily: 'inherit',
        outline: 'none',
    };

    // Render Password Login Screen if not authenticated
    if (!isAuthenticated) {
        return (
            <div style={{ backgroundColor: '#000000', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem', color: '#FFFFFF', fontFamily: 'system-ui, sans-serif' }}>
                <div style={{ maxWidth: '420px', width: '100%', backgroundColor: '#0A0A0A', border: '1px solid #333333', padding: '2.5rem', borderRadius: '6px', boxShadow: '0 10px 30px rgba(0,0,0,0.8)' }}>

                    <h1 style={{
                        fontSize: '2rem',
                        fontWeight: '700',
                        marginBottom: '2rem',
                        color: '#FFFFFF',
                        letterSpacing: '-0.02em',
                        textDecoration: 'underline',
                        textDecorationColor: '#E60000',
                        textDecorationThickness: '4px',
                        textUnderlineOffset: '8px'
                    }}>
                        Admin Portal
                    </h1>

                    <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column' }}>
                        <label style={{ marginBottom: '0.5rem', fontWeight: '600', color: '#CCCCCC', fontSize: '0.9rem' }}>Enter Access Password</label>
                        <input
                            type="password"
                            name="password"
                            required
                            style={inputStyle}
                            placeholder="Password..."
                            autoComplete="current-password"
                        />

                        <button
                            type="submit"
                            style={{
                                padding: '1rem',
                                backgroundColor: '#E60000',
                                color: '#FFFFFF',
                                border: 'none',
                                borderRadius: '4px',
                                fontWeight: '700',
                                fontSize: '1rem',
                                cursor: 'pointer',
                                textTransform: 'uppercase',
                                letterSpacing: '0.05em',
                                marginTop: '0.5rem',
                                transition: 'background-color 0.2s'
                            }}
                        >
                            Authorize Access
                        </button>

                        {authError && (
                            <div style={{
                                marginTop: '1.5rem',
                                padding: '0.75rem 1rem',
                                backgroundColor: '#330000',
                                borderLeft: '4px solid #FF0000',
                                color: '#FFFFFF',
                                fontSize: '0.9rem'
                            }}>
                                {authError}
                            </div>
                        )}
                    </form>

                </div>
            </div>
        );
    }

    // Render Actual Admin Portal Form when authenticated
    return (
        <div style={{ backgroundColor: '#000000', minHeight: '100vh', padding: '4rem 2rem', color: '#FFFFFF', fontFamily: 'system-ui, sans-serif' }}>
            <div style={{ maxWidth: '600px', margin: '0 auto' }}>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem' }}>
                    <h1 style={{
                        fontSize: '2.5rem',
                        fontWeight: '700',
                        margin: 0,
                        color: '#FFFFFF',
                        letterSpacing: '-0.02em',
                        textDecoration: 'underline',
                        textDecorationColor: '#E60000',
                        textDecorationThickness: '4px',
                        textUnderlineOffset: '8px'
                    }}>
                        Admin Portal
                    </h1>
                    <button
                        onClick={() => setIsAuthenticated(false)}
                        style={{
                            background: 'transparent',
                            border: '1px solid #333333',
                            color: '#AAAAAA',
                            padding: '0.5rem 1rem',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontSize: '0.8rem',
                            fontWeight: '600'
                        }}
                    >
                        Lock Portal
                    </button>
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column' }}>

                    <label style={{ marginBottom: '0.5rem', fontWeight: '600', color: '#CCCCCC' }}>Title</label>
                    <input type="text" name="title" required style={inputStyle} placeholder="Enter title..." />

                    <label style={{ marginBottom: '0.5rem', fontWeight: '600', color: '#CCCCCC' }}>Category</label>
                    <select name="category" required style={inputStyle}>
                        <option value="event">Event</option>
                        <option value="blog">Blog</option>
                    </select>

                    <label style={{ marginBottom: '0.5rem', fontWeight: '600', color: '#CCCCCC' }}>Content</label>
                    <textarea name="content" required rows={6} style={{ ...inputStyle, resize: 'vertical' }} placeholder="Write your content here..."></textarea>

                    <label style={{ marginBottom: '0.5rem', fontWeight: '600', color: '#CCCCCC' }}>Upload Media (Image or PDF)</label>
                    <input type="file" name="file" accept="image/*,application/pdf" style={inputStyle} />

                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            padding: '1rem',
                            backgroundColor: loading ? '#333333' : '#E60000',
                            color: '#FFFFFF',
                            border: 'none',
                            borderRadius: '4px',
                            fontWeight: '700',
                            fontSize: '1rem',
                            cursor: loading ? 'not-allowed' : 'pointer',
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em',
                            marginTop: '1rem'
                        }}
                    >
                        {loading ? 'Publishing Data...' : 'Publish Content'}
                    </button>

                    {/* Status Message */}
                    {message && (
                        <div style={{
                            marginTop: '2rem',
                            padding: '1rem',
                            backgroundColor: message.includes('successfully') ? '#003300' : '#330000',
                            borderLeft: `4px solid ${message.includes('successfully') ? '#00FF00' : '#FF0000'}`,
                            color: '#FFFFFF'
                        }}>
                            {message}
                        </div>
                    )}
                </form>

            </div>
        </div>
    );
}