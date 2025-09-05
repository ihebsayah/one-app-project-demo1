import type { APIRoute } from 'astro';
import { store } from '../../../../../lib/store';

export const DELETE: APIRoute = async ({ params, cookies }) => {
  console.log('Received section deletion request');
  
  // Check authentication
  const session = cookies.get('session');
  if (session?.value !== 'demo-user') {
    console.log('Authentication failed');
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }

  try {
    const { id: cvId, sectionId } = params;
    if (!cvId || !sectionId) {
      throw new Error('CV ID and Section ID are required');
    }
    
    console.log('Deleting section:', { cvId, sectionId });
    
    // Delete section from CV
    const success = store.deleteSection(cvId, sectionId);
    console.log('Delete section result:', success);
    
    if (!success) {
      return new Response(JSON.stringify({ error: 'Failed to delete section' }), {
        status: 500,
        headers: {
          'Content-Type': 'application/json'
        }
      });
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  } catch (error) {
    console.error('Error deleting section:', error);
    return new Response(JSON.stringify({ error: 'Failed to delete section' }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }
}; 