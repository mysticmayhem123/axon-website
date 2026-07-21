import { sql } from '@vercel/postgres';

export default async function EventsPage() {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let events: any[] = [];
// eslint-disable-next-line @typescript-eslint/no-explicit-any
    let fetchError: any = null;
    try {
        const { rows } = await sql`
      SELECT * FROM posts WHERE category = 'event' ORDER BY date DESC;
    `;
        events = rows;
    } catch (error) {
        fetchError = error;
    }

    if (fetchError) {
        return (
            <div style={{ padding: '2rem', color: '#FF3333', backgroundColor: '#000000', minHeight: '100vh' }}>
                <h1>Error loading events</h1>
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
                    textUnderlineOffset: '8px' // Pushes the line down slightly for a cleaner look
                }}>
                    Events
                </h1>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    {events.map((event) => (
                        <article
                            key={event.id}
                            style={{
                                backgroundColor: '#0A0A0A', // Very dark grey so the card stands out from the black background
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
                                {new Date(event.date).toLocaleDateString('en-US', {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                })}
                            </div>

                            <h2 style={{ fontSize: '1.75rem', fontWeight: '600', marginBottom: '1rem', color: '#FFFFFF' }}>
                                {event.title}
                            </h2>

                            <p style={{ lineHeight: '1.7', color: '#CCCCCC', marginBottom: '1.5rem' }}>
                                {event.content}
                            </p>

                            {event.image_url && event.image_url !== 'https://example.com/placeholder.jpg' && (
                                <img
                                    src={event.image_url}
                                    alt={event.title}
                                    style={{ width: '100%', maxHeight: '400px', objectFit: 'cover', borderRadius: '2px', border: '1px solid #333333' }}
                                />
                            )}
                        </article>
                    ))}
                </div>

            </div>
        </div>
    );
}