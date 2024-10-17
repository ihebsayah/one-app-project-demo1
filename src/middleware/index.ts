import { defineMiddleware } from "astro:middleware";

export const onRequest = defineMiddleware(async (context, next) => {
  const { hostname } = context.url;
  console.log(hostname);
  await fetch(
    "https://api.vercel.com/v2/domains/example.com/records?slug=SOME_STRING_VALUE&teamId=SOME_STRING_VALUE",
    {
      body: {
        name: "subdomain",
        type: "A",
        ttl: 60,
        value: "192.0.2.42",
        comment: "used to verify ownership of domain",
      },
      headers: {
        Authorization: "Bearer <TOKEN>",
      },
      method: "post",
    },
  );

  return next();
});
