import type { APIRoute } from 'astro';
import { store } from '../../../lib/store';

export const POST: APIRoute = async ({ request, cookies }) => {
  // Check authentication
  const session = cookies.get('session');
  if (session?.value !== 'demo-user') {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }

  try {
    const { name } = await request.json();
    
    // Create new CV
    const cv = store.createCV('demo-user-123', name);
    
    if (!cv) {
      return new Response(JSON.stringify({ error: 'Failed to create CV' }), {
        status: 500,
        headers: {
          'Content-Type': 'application/json'
        }
      });
    }

    return new Response(JSON.stringify(cv), {
      status: 200,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  } catch (error) {
    console.error('Error in CV creation:', error);
    return new Response(JSON.stringify({ error: 'Invalid request' }), {
      status: 400,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }
}; 