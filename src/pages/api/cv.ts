import type { APIRoute } from 'astro';
import { db, cv } from 'astro:db';
import { v4 as uuidv4 } from 'uuid';

export const POST: APIRoute = async ({ request }) => {
  try {
    const cv_id = uuidv4();
    const userId = 'default-user'; // In a real app, get this from the authenticated user

    await db.insert(cv).values({
      cv_id,
      userId,
    });

    return new Response(JSON.stringify({ cv_id }), {
      status: 201,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  } catch (error) {
    console.error('Error creating CV:', error);
    return new Response(JSON.stringify({ error: 'Failed to create CV' }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }
}; 