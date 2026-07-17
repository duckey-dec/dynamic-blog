export const useBlog = async (slug: string) => {
  const config = useRuntimeConfig()

  const { data, error } = await useFetch(
    `${config.public.apiBase}/api/pages/blog/${slug}`
  )

  if (error.value) {
    console.error(error.value)
  }

  return data
}