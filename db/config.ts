import { defineDb, defineTable, column } from "astro:db";

export const User = defineTable({
  columns: {
    userId: column.text({ primaryKey: true }),
    cv_id: column.text(),
  },
  foreignKeys: [
    {
      columns: ["cv_id"],
      references: () => cv.columns.cv_id,
    },
  ],
});

export const Page = defineTable({
  columns: {
    id: column.number({ primaryKey: true }),
    title: column.text(),
    content: column.json(),
    userId: column.text(),
  },
});

export const cv = defineTable({
  columns: {
    cv_id: column.text({ primaryKey: true }),
    userId: column.text(),
  },
});

export const TextSection = defineTable({
  columns: {
    textSectionId: column.number({ primaryKey: true }),
    title: column.text(),
    caption: column.text(),
    userId: column.text({ references: () => User.columns.userId }),
  },
});

export const ExpSection = defineTable({
  columns: {
    expSectionId: column.number({ primaryKey: true }),
    title: column.text(),
    company: column.text(),
    startDate: column.text(),
    endDate: column.text(),
    location: column.text(),
    description: column.text(),
    userId: column.text({ references: () => User.columns.userId }),
  },
});

export const CertSection = defineTable({
  columns: {
    CertSectionId: column.number({ primaryKey: true }),
    title: column.text(),
    caption: column.text(),
    userId: column.text({ references: () => User.columns.userId }),
  },
});

export const Skill = defineTable({
  columns: {
    skill_id: column.number({ primaryKey: true }),
    title: column.text(),
    userId: column.text({ references: () => User.columns.userId }),
  },
});

export const SkillSection = defineTable({
  columns: {
    skillSectionId: column.number({ primaryKey: true }),
    skill_id: column.number(),
    userId: column.text({ references: () => User.columns.userId }),
  },
  foreignKeys: [
    {
      columns: ["skill_id"],
      references: () => Skill.columns.skill_id,
    },
  ],
});

export const ProjectSection = defineTable({
  columns: {
    projectSectionId: column.number({ primaryKey: true }),
    title: column.text(),
    description: column.text(),
    userId: column.text({ references: () => User.columns.userId }),
    tags: column.text(),
  },
});

// https://astro.build/db/config
export default defineDb({
  tables: {
    Page,
    TextSection,
    cv,
    ExpSection,
    CertSection,
    Skill,
    SkillSection,
    ProjectSection,
    User,
  },
});
