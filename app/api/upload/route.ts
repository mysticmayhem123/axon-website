import { put } from '@vercel/blob';
import { sql } from '@vercel/postgres';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    // TEMPORARILY BYPASSED FOR LOCAL TESTING
    /*
    const session = await getServerSession();
    if (!session || !session.user?.email?.endsWith('@axonelcorp.com')) {
      return NextResponse.json({ error: 'Unauthorized Access' }, { status: 401 });
    }
    */

    try {
        const formData = await request.formData();
        const file = formData.get('file') as File;
        const title = formData.get('title') as string;
        const date = formData.get('date') as string;
        const category = formData.get('category') as string;

        if (!file || !title || !date || !category) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        const blob = await put(file.name, file, {
            access: 'public',
            token: process.env.BLOB_READ_WRITE_TOKEN
        });

        await sql`
      INSERT INTO posts (title, date, category, file_url) 
      VALUES (${title}, ${date}, ${category}, ${blob.url})
    `;

        return NextResponse.json({ success: true, url: blob.url });

    } catch (error) {
        console.error("Database or upload error:", error);
        return NextResponse.json({ error: 'Upload failed' }, { status: 500 });
    }
}