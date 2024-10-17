import { defineMiddleware } from "astro:middleware";

export const onRequest = defineMiddleware(async (context, next) => {
  const { hostname } = context.url;
  console.log(hostname);
  addDomain();
  return next();
});

async function x() {
  await fetch("https://api.vercel.com/v5/domains", {
    body: JSON.stringify({
      name: "dochat.ai",
      cdnEnabled: true,
      zone: true,
      method: "add",
    }),
    headers: {
      Authorization: `Bearer ${import.meta.env.VERCEL_ACCOUNT_API_KEY}`,
      "Content-Type": "application/json",
    },
    method: "POST",
  })
    .then((response) => response.json())
    .then((data) => console.log(data));
}

async function listDomains() {
  return fetch("https://api.vercel.com/v5/domains", {
    headers: {
      Authorization: `Bearer ${import.meta.env.VERCEL_ACCOUNT_API_KEY}`,
      "Content-Type": "application/json",
    },
  })
    .then((response) => response.json())
    .then((data) => console.log(data.domains));
}

async function addDomain() {
  return fetch("https://api.vercel.com/v10/projects/one-page-app/domains", {
    body: JSON.stringify({
      name: "www.dochat.ai",
    }),
    headers: {
      Authorization: `Bearer ${import.meta.env.VERCEL_ACCOUNT_API_KEY}`,
      "Content-Type": "application/json",
    },
    method: "post",
  })
    .then((response) => response.json())
    .then((data) => console.log(data));
}

async function listDomainInfo() {
  return fetch("https://api.vercel.com/v4/domains/dochat.ai/records", {
    headers: {
      Authorization: `Bearer ${import.meta.env.VERCEL_ACCOUNT_API_KEY}`,
      "Content-Type": "application/json",
    },
  })
    .then((response) => response.json())
    .then((data) => console.log(data));
}
