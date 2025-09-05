import type { APIRoute } from 'astro';
import { store } from '../../../../lib/store';
import type { Section } from '../../../../lib/store';

export const POST: APIRoute = async ({ params, request, cookies }) => {
  console.log('Received section creation request');
  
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
    const cvId = params.id;
    if (!cvId) {
      throw new Error('CV ID is required');
    }
    console.log('CV ID:', cvId);

    // Get section data from request
    const sectionData = await request.json() as Section;
    console.log('Section data:', sectionData);
    
    // Get CV before adding section
    const cvBefore = store.getCVs('demo-user-123').find(cv => cv.cv_id === cvId);
    console.log('CV before adding section:', cvBefore);
    
    // Add section to CV
    const success = store.addSection(cvId, sectionData);
    console.log('Add section result:', success);
    
    // Get CV after adding section
    const cvAfter = store.getCVs('demo-user-123').find(cv => cv.cv_id === cvId);
    console.log('CV after adding section:', cvAfter);
    
    if (!success) {
      return new Response(JSON.stringify({ error: 'Failed to add section' }), {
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
    console.error('Error adding section:', error);
    return new Response(JSON.stringify({ error: 'Failed to add section', details: error instanceof Error ? error.message : 'Unknown error' }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }
}; 