export interface TextSection {
  id: string;
  type: "TextSection";
  title: string;
  text: string;
  shouldDisplayTitle: boolean;
}

export interface ExpSection {
  id: string;
  type: "TextSection";
  title: string;
  text: string;
  description: string;

  shouldDisplayTitle: boolean;
}

export interface CertSection {
  id: string;
  type: "CertSection";
  title: string;
  text: string;
  shouldDisplayTitle: boolean;
}

export interface SkillSection {
  id: string;
  type: "SkillSection";
  title: string;
  text: string;
  shouldDisplayTitle: boolean;
}

export interface ProjectSection {
  id: string;
  type: "ProjectSection";
  title: string;
  text: string;
  shouldDisplayTitle: boolean;
}

export type Section = [
  TextSection,
  ExpSection,
  CertSection,
  SkillSection,
  ProjectSection,
];

export interface PageContent {
  sections: Section[];
  allowEditing?: boolean;
}
