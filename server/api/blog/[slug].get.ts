// server/api/blog/[slug].get.ts

interface BlogApiResponse {
  success: boolean;
  message?: string;
  data?: unknown;
}

export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, "slug");

  if (!slug) {
    throw createError({
      statusCode: 400,
      statusMessage: "Missing blog slug.",
    });
  }

  const { blogApiBase } = useRuntimeConfig();

  if (!blogApiBase) {
    throw createError({
      statusCode: 500,
      statusMessage: "Blog API base URL is not configured.",
    });
  }

  try {
    const response = await $fetch<BlogApiResponse>(
      `${blogApiBase}/${encodeURIComponent(slug)}`,
      {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
        timeout: 10000,
      }
    );

    if (!response.success || !response.data) {
      throw createError({
        statusCode: 502,
        statusMessage:
          response.message || "Invalid response received from the upstream API.",
      });
    }

    return response;
  } catch (error: any) {
    if (error.statusCode) {
      throw error;
    }

    throw createError({
      statusCode: error?.response?.status || 502,
      statusMessage: "Unable to fetch the blog article.",
    });
  }
});