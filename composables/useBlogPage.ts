// composables/useBlogPage.ts
// -----------------------------------------------------------------------------
// Fetches a page document, sorts `page.components` by `position`, and splits
// off the non-visual `seo-component` entry (consumed via useSeoMeta instead of
// being rendered). Equivalent to what api.js + main.js used to do together.
// -----------------------------------------------------------------------------
export interface PageComponent {
  id: number | string;
  position: number;
  data: Record<string, any>;
  definition: { slug: string; [key: string]: any };
}

export async function useBlogPage(slug: string) {
  const { data, pending, error, refresh } = await useFetch<{
    success: boolean;
    message: string;
    data: { page?: { components?: PageComponent[] } };
  }>(`/api/blog/${slug}`, {
    key: `blog-page-${slug}`,
  });

  const components = computed<PageComponent[]>(
    () => data.value?.data?.page?.components ?? []
  );

  const sortedComponents = computed(() =>
    [...components.value].sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
  );

  const seoComponent = computed(() =>
    sortedComponents.value.find((c) => c.definition?.slug === "seo-component")
  );

  /** Everything except the non-visual SEO entry, in position order. */
  const renderableComponents = computed(() =>
    sortedComponents.value.filter((c) => c.definition?.slug !== "seo-component")
  );

  const notFound = computed(
    () => !pending.value && !error.value && sortedComponents.value.length === 0
  );

  return {
    data,
    pending,
    error,
    refresh,
    sortedComponents,
    seoComponent,
    renderableComponents,
    notFound,
  };
}
