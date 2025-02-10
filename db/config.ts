import { defineDb, defineTable, column } from "astro:db";

const Page = defineTable({
  columns: {
    id: column.number({ primaryKey: true }),
    title: column.text(),
    content: column.json(),
    userId: column.text(),
  },
});

// https://astro.build/db/config
export default defineDb({
  tables: { Page },
});
