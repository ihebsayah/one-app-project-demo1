import { clerkMiddleware, createRouteMatcher } from "@clerk/astro/server";
import { sequence } from "astro:middleware";

const isProtectedRoute = createRouteMatcher(["/admin(.*)"]);

const clerkCustomMiddleware = clerkMiddleware(async (auth, context, next) => {
  const { redirectToSignIn, userId } = auth();

  if (isProtectedRoute(context.request) && !userId) {
    return redirectToSignIn();
  }

  return next();
});

const test = async (context, next) => {
  return next();
};

export const onRequest = sequence(clerkCustomMiddleware, test);

// my logic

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
