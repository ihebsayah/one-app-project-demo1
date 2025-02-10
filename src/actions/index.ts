import { defineAction } from "astro:actions";
import { db, Page } from "astro:db";

export const server = {
  createPage: defineAction({
    handler: async (input, context) => {
      await db.insert(Page).values({
        title: "New Page",
        content: { element: "p" },
        userId: context.locals.auth().userId!,
      });
    },
  }),
};
