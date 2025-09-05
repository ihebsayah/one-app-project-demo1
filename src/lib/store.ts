interface User {
  id: string;
  email: string;
  name: string;
}

interface CV {
  cv_id: string;
  userId: string;
  name: string;
  sections: Section[];
}

type SectionType = 'text' | 'experience' | 'certification' | 'skill' | 'project';

interface BaseSection {
  id: string;
  type: SectionType;
  title: string;
  isMainSection?: boolean;
  parentId?: string;
}

interface TextSection extends BaseSection {
  type: 'text';
  caption: string;
}

interface ExperienceSection extends BaseSection {
  type: 'experience';
  company?: string;
  startDate?: string;
  endDate?: string;
  location?: string;
  description?: string;
}

interface CertificationSection extends BaseSection {
  type: 'certification';
  caption?: string;
}

interface SkillSection extends BaseSection {
  type: 'skill';
  skills?: string[];
}

interface ProjectSection extends BaseSection {
  type: 'project';
  description?: string;
  tags?: string[];
}

type Section = TextSection | ExperienceSection | CertificationSection | SkillSection | ProjectSection;

// Section type labels
const SECTION_TYPE_LABELS: Record<SectionType, string> = {
  text: 'Text',
  experience: 'Experience',
  certification: 'Certifications',
  skill: 'Skills',
  project: 'Projects'
};

// Mock user data
const MOCK_USER: User = {
  id: "demo-user-123",
  email: "demo@example.com",
  name: "Demo User"
};

const MOCK_PASSWORD = "demo123";

// Keep CVs in a global variable to persist between requests
let globalCVs: CV[] = [];

class Store {
  private static instance: Store;
  
  private constructor() {}

  static getInstance(): Store {
    if (!Store.instance) {
      Store.instance = new Store();
    }
    return Store.instance;
  }

  getCurrentUser(): User | null {
    try {
      if (typeof document === 'undefined') {
        // Server-side: return mock user for demo
        return MOCK_USER;
      }
      
      const userCookie = this.getCookie('currentUser');
      return userCookie ? JSON.parse(decodeURIComponent(userCookie)) : null;
    } catch (error) {
      console.error('Error getting current user:', error);
      return null;
    }
  }

  login(email: string, password: string): User | null {
    try {
      // Check for mock user credentials
      if (email === MOCK_USER.email && password === MOCK_PASSWORD) {
        if (typeof document !== 'undefined') {
          this.setCookie('currentUser', encodeURIComponent(JSON.stringify(MOCK_USER)), 7);
        }
        return MOCK_USER;
      }

      // For demo purposes, also allow any other login
      const userId = crypto.randomUUID();
      const user: User = {
        id: userId,
        email,
        name: email.split('@')[0]
      };
      
      if (typeof document !== 'undefined') {
        this.setCookie('currentUser', encodeURIComponent(JSON.stringify(user)), 7);
      }
      return user;
    } catch (error) {
      console.error('Error during login:', error);
      return null;
    }
  }

  logout() {
    if (typeof document !== 'undefined') {
      this.deleteCookie('currentUser');
    }
  }

  getCVs(userId: string): CV[] {
    console.log('Getting CVs for user:', userId);
    console.log('Current CVs:', globalCVs);
    return globalCVs.filter(cv => cv.userId === userId);
  }

  getCV(cvId: string): CV | null {
    console.log('Getting CV by ID:', cvId);
    console.log('Current CVs:', globalCVs);
    return globalCVs.find(cv => cv.cv_id === cvId) || null;
  }

  createCV(userId: string, name: string = 'Untitled CV', cvId?: string): CV | null {
    try {
      const newCV: CV = {
        cv_id: cvId || crypto.randomUUID(),
        userId,
        name,
        sections: []
      };
      
      // Remove any existing CV with the same ID
      if (cvId) {
        globalCVs = globalCVs.filter(cv => cv.cv_id !== cvId);
      }
      
      globalCVs.push(newCV);
      console.log('Created new CV:', newCV);
      console.log('Current CVs:', globalCVs);
      return newCV;
    } catch (error) {
      console.error('Error creating CV:', error);
      return null;
    }
  }

  addSection(cvId: string, section: Section): boolean {
    try {
      console.log('Adding section to CV:', cvId);
      console.log('Section data:', section);
      console.log('Current CVs:', globalCVs);

      const cvIndex = globalCVs.findIndex(cv => cv.cv_id === cvId);
      if (cvIndex === -1) {
        console.log('CV not found:', cvId);
        return false;
      }

      // Get the CV
      const cv = globalCVs[cvIndex];

      // Initialize sections array if it doesn't exist
      if (!cv.sections) {
        cv.sections = [];
      }

      // If this is not a subsection, check if a main section of this type already exists
      if (!section.parentId) {
        const existingMainSection = cv.sections.find(
          s => s.type === section.type && s.isMainSection
        );
        
        if (existingMainSection) {
          console.log('Main section of type already exists:', section.type);
          return false;
        }

        // Set as main section with the standard title
        section.isMainSection = true;
        section.title = SECTION_TYPE_LABELS[section.type];
      }

      // Add the section
      cv.sections.push(section);

      // Update the CV in the global array
      globalCVs[cvIndex] = cv;

      console.log('Updated CV:', cv);
      console.log('Current CVs:', globalCVs);
      return true;
    } catch (error) {
      console.error('Error adding section:', error);
      return false;
    }
  }

  deleteSection(cvId: string, sectionId: string): boolean {
    try {
      console.log('Deleting section from CV:', cvId);
      console.log('Section ID:', sectionId);
      console.log('Current CVs:', globalCVs);

      const cvIndex = globalCVs.findIndex(cv => cv.cv_id === cvId);
      if (cvIndex === -1) {
        console.log('CV not found:', cvId);
        return false;
      }

      // Get the CV
      const cv = globalCVs[cvIndex];

      // Find and remove the section
      const sectionIndex = cv.sections.findIndex(section => section.id === sectionId);
      if (sectionIndex === -1) {
        console.log('Section not found:', sectionId);
        return false;
      }

      // Remove the section and any subsections
      cv.sections = cv.sections.filter(section => 
        section.id !== sectionId && section.parentId !== sectionId
      );

      // Update the CV in the global array
      globalCVs[cvIndex] = cv;

      console.log('Updated CV:', cv);
      console.log('Current CVs:', globalCVs);
      return true;
    } catch (error) {
      console.error('Error deleting section:', error);
      return false;
    }
  }

  private setCookie(name: string, value: string, days: number) {
    if (typeof document === 'undefined') return;
    
    const date = new Date();
    date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
    const expires = "; expires=" + date.toUTCString();
    document.cookie = name + "=" + value + expires + "; path=/";
  }

  private getCookie(name: string): string | null {
    if (typeof document === 'undefined') return null;
    
    const nameEQ = name + "=";
    const ca = document.cookie.split(';');
    for (let i = 0; i < ca.length; i++) {
      let c = ca[i];
      while (c.charAt(0) === ' ') c = c.substring(1, c.length);
      if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
    }
    return null;
  }

  private deleteCookie(name: string) {
    if (typeof document === 'undefined') return;
    document.cookie = name + '=; Max-Age=-99999999; path=/';
  }
}

export const store = Store.getInstance();
export type { User, CV, Section, TextSection, ExperienceSection, CertificationSection, SkillSection, ProjectSection }; 