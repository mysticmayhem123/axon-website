'use server';

import { sql } from '@vercel/postgres';
import { put } from '@vercel/blob';
import { revalidatePath } from 'next/cache';

export async function createContent(formData: FormData) {
    const title = formData.get('title') as string;
    const content = formData.get('content') as string;
    const category = formData.get('category') as string;
    const file = formData.get('file') as File;

    let fileUrl = '';

    // 1. Upload the file (Image or PDF) to Vercel Blob
    if (file && file.size > 0) {
        const blob = await put(file.name, file, {
            access: 'public',
            addRandomSuffix: true, // Generates a unique filename to prevent overwrite errors
        });
        fileUrl = blob.url; // Save the unique Vercel Blob URL
    }

    // 2. Insert the new record into Vercel Postgres
    await sql`
    INSERT INTO posts (title, content, category, date, image_url)
    VALUES (${title}, ${content}, ${category}, NOW(), ${fileUrl})
  `;

    // 3. Clear the Next.js cache so the new post appears immediately
    revalidatePath('/events');
    revalidatePath('/blogs');

    return { success: true };
}
