import { sql } from '@vercel/postgres';

export default async function BlogsPage() {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let blogs: any[] = [];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let fetchError: any = null;
    try {
        // Fetch only the posts categorized as 'blog'
        const { rows } = await sql`
      SELECT * FROM posts WHERE category = 'blog' ORDER BY date DESC;
    `;
        blogs = rows;
    } catch (error) {
        fetchError = error;
    }

    if (fetchError) {
        return (
            <div style={{ padding: '2rem', color: '#FF3333', backgroundColor: '#000000', minHeight: '100vh' }}>
                <h1>Error loading blogs</h1>
                <pre>{String(fetchError)}</pre>
            </div>
        );
    }

    return (
        <div style={{ backgroundColor: '#000000', minHeight: '100vh', padding: '4rem 2rem', color: '#FFFFFF', fontFamily: 'system-ui, sans-serif' }}>
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>

                <h1 style={{
                    fontSize: '2.5rem',
                    fontWeight: '700',
                    marginBottom: '3rem',
                    color: '#FFFFFF',
                    letterSpacing: '-0.02em',
                    textDecoration: 'underline',
                    textDecorationColor: '#E60000', // Red underline
                    textDecorationThickness: '4px',
                    textUnderlineOffset: '8px'
                }}>
                    Blogs
                </h1>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    {blogs.map((blog) => (
                        <article
                            key={blog.id}
                            style={{
                                backgroundColor: '#0A0A0A', // Very dark grey card
                                padding: '2.5rem',
                                borderRadius: '4px',
                                border: '1px solid #222222',
                                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.5)'
                            }}
                        >
                            <div style={{
                                fontSize: '0.875rem',
                                fontWeight: '600',
                                letterSpacing: '0.1em',
                                color: '#FFFFFF',
                                textTransform: 'uppercase',
                                marginBottom: '1rem',
                                display: 'inline-block',
                                textDecoration: 'underline',
                                textDecorationColor: '#E60000', // Red underline for the date
                                textDecorationThickness: '2px',
                                textUnderlineOffset: '4px'
                            }}>
                                {new Date(blog.date).toLocaleDateString('en-US', {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                })}
                            </div>

                            <h2 style={{ fontSize: '1.75rem', fontWeight: '600', marginBottom: '1rem', color: '#FFFFFF' }}>
                                {blog.title}
                            </h2>

                            <p style={{ lineHeight: '1.7', color: '#CCCCCC', marginBottom: '1.5rem' }}>
                                {blog.content}
                            </p>
                            {/* Check if media exists */}
                            {blog.image_url && blog.image_url !== 'https://example.com/placeholder.jpg' && (
                                blog.image_url.endsWith('.pdf') ? (
                                    // If it's a PDF, render a styled button
                                    <a
                                        href={blog.image_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{
                                            display: 'inline-block',
                                            marginTop: '1rem',
                                            padding: '0.75rem 1.5rem',
                                            backgroundColor: '#E60000',
                                            color: '#FFFFFF',
                                            textDecoration: 'none',
                                            fontWeight: '700',
                                            borderRadius: '4px',
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.05em',
                                            border: 'none'
                                        }}
                                    >
                                        View PDF Document
                                    </a>
                                ) : (
                                    // If it's an image, render the picture
                                    <img
                                        src={blog.image_url}
                                        alt={blog.title}
                                        style={{ width: '100%', maxHeight: '400px', objectFit: 'cover', borderRadius: '2px', border: '1px solid #333333', marginTop: '1rem' }}
                                    />
                                )
                            )}

                        </article>
                    ))}
                </div>

            </div>
        </div>
    );
}