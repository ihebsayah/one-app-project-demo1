export interface TextSection {
  id: string;
  type: "text";
  title: string;
  text: string;
  shouldDisplayTitle: boolean;
}

export type Section = TextSection;

export interface PageContent {
  sections: Section[];
  allowEditing?: boolean;
}
