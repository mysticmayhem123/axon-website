'use client';

import { useState } from 'react';
import { createContent } from './actions';

export default function AdminPage() {
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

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

    return (
        <div style={{ backgroundColor: '#000000', minHeight: '100vh', padding: '4rem 2rem', color: '#FFFFFF', fontFamily: 'system-ui, sans-serif' }}>
            <div style={{ maxWidth: '600px', margin: '0 auto' }}>

                <h1 style={{
                    fontSize: '2.5rem',
                    fontWeight: '700',
                    marginBottom: '3rem',
                    color: '#FFFFFF',
                    letterSpacing: '-0.02em',
                    textDecoration: 'underline',
                    textDecorationColor: '#E60000',
                    textDecorationThickness: '4px',
                    textUnderlineOffset: '8px'
                }}>
                    Admin Portal
                </h1>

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