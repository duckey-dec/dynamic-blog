// server/api/blog/[slug].get.ts

import blogData from "~/data/blog.json";

export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, "slug");

  if (!slug) {
    throw createError({
      statusCode: 400,
      statusMessage: "Missing blog slug.",
    });
  }

  // If the JSON is for this blog, return it directly.
  // Later, when you have multiple blogs, you'll filter by slug here.
  return blogData;
});