import type { APIRoute } from 'astro';
import { db, TextSection, ExpSection, CertSection, SkillSection, ProjectSection, eq } from 'astro:db';

export const POST: APIRoute = async ({ request, params }) => {
  try {
    const { cvId } = params;
    const data = await request.json();
    const userId = 'default-user'; // In a real app, get this from the authenticated user

    let result;
    switch (data.type) {
      case 'TextSection':
        result = await db.insert(TextSection).values({
          title: data.title,
          caption: data.text,
          userId,
        });
        break;
      case 'ExpSection':
        result = await db.insert(ExpSection).values({
          title: data.title,
          company: data.company || '',
          startDate: data.startDate || '',
          endDate: data.endDate || '',
          location: data.location || '',
          description: data.text,
          userId,
        });
        break;
      case 'CertSection':
        result = await db.insert(CertSection).values({
          title: data.title,
          caption: data.text,
          userId,
        });
        break;
      case 'SkillSection':
        if (!data.skill_id || typeof data.skill_id !== 'number') {
          throw new Error('skill_id must be a number for SkillSection');
        }
        result = await db.insert(SkillSection).values({
          skill_id: data.skill_id,
          userId,
        });
        break;
      case 'ProjectSection':
        result = await db.insert(ProjectSection).values({
          title: data.title,
          description: data.text,
          tags: data.tags || '',
          userId,
        });
        break;
      default:
        throw new Error('Invalid section type');
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 201,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  } catch (error) {
    console.error('Error creating section:', error);
    return new Response(JSON.stringify({ error: 'Failed to create section' }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }
};

export const DELETE: APIRoute = async ({ params }) => {
  try {
    const { sectionId } = params;
    if (!sectionId) {
      return new Response(JSON.stringify({ error: 'Section ID is required' }), {
        status: 400,
        headers: {
          'Content-Type': 'application/json',
        },
      });
    }
    
    const id = parseInt(sectionId);
    
    // Since we don't know which table the section is in, we'll try to delete from all
    await Promise.all([
      db.delete(TextSection).where(eq(TextSection.textSectionId, id)),
      db.delete(ExpSection).where(eq(ExpSection.expSectionId, id)),
      db.delete(CertSection).where(eq(CertSection.CertSectionId, id)),
      db.delete(SkillSection).where(eq(SkillSection.skillSectionId, id)),
      db.delete(ProjectSection).where(eq(ProjectSection.projectSectionId, id)),
    ]);

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  } catch (error) {
    console.error('Error deleting section:', error);
    return new Response(JSON.stringify({ error: 'Failed to delete section' }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }
}; 