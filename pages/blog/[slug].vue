<template>
  <main class="min-h-screen bg-white">
    <BlogLoadingState v-if="pending" />

    <BlogErrorState
      v-else-if="error"
      :message="error.message"
      @retry="refresh"
    />

    <BlogErrorState
      v-else-if="notFound"
      message="This page has no content sections to display."
      @retry="refresh"
    />

    <template v-else>

      <!-- Sticky Navigation -->
      <div class="sticky top-0 z-50 bg-white border-b shadow-sm">
        <div class="max-w-7xl mx-auto overflow-x-auto">
          <nav class="flex gap-8 px-6">
            <a
              v-for="(item, index) in stickyNavItems"
              :key="index"
              :href="'#section-' + index"
              class="py-4 whitespace-nowrap text-gray-700 hover:text-blue-600 hover:border-b-2 hover:border-blue-600 transition"
            >
              {{ item }}
            </a>
          </nav>
        </div>
      </div>

      <!-- Blog Sections -->
      <section
        v-for="(component, idx) in renderableComponents"
        :key="component.id"
        :id="'section-' + idx"
      >
        <BlogComponentRenderer
          :component="component"
          :index="idx"
        />
      </section>

      <!-- Footer -->
      <footer class="bg-slate-900 text-white mt-16">
        <div class="max-w-7xl mx-auto px-6 py-12">
          <div class="grid md:grid-cols-3 gap-8">

            <div>
              <h3 class="text-2xl font-bold mb-4">Yugme</h3>
              <p class="text-slate-300">
                Secure WhatsApp Business API solutions for modern businesses.
              </p>
            </div>

            <div>
              <h3 class="text-xl font-semibold mb-4">Contact</h3>
              <p>📞 +91 98765 43210</p>
              <p>📧 support@yugme.com</p>
              <p>📍 Chennai, Tamil Nadu, India</p>
            </div>

            <div>
              <h3 class="text-xl font-semibold mb-4">Services</h3>
              <ul class="space-y-2 text-slate-300">
                <li>✔ WhatsApp Business API</li>
                <li>✔ OTP Authentication</li>
                <li>✔ Bulk Messaging</li>
                <li>✔ Customer Support</li>
              </ul>
            </div>

          </div>

          <div class="border-t border-slate-700 mt-10 pt-6 text-center text-slate-400">
            © 2026 Yugme. All Rights Reserved.
          </div>
        </div>
      </footer>

    </template>
  </main>
</template>

<script setup lang="ts">
import { computed } from "vue"

const route = useRoute()
const slug = route.params.slug as string

const {
  renderableComponents,
  seoComponent,
  pending,
  error,
  notFound,
  refresh,
} = await useBlogPage(slug)

const stickyNavItems = computed(() =>
  renderableComponents.value.map((component: any) =>
    component.definition?.name ||
    component.definition?.slug ||
    "Section"
  )
)

useSeoMeta({
  title: () => seoComponent.value?.data?.title || "Blog Details",
  description: () =>
    seoComponent.value?.data?.description || "Dynamic blog details page",
  ogTitle: () => seoComponent.value?.data?.title,
  ogDescription: () => seoComponent.value?.data?.description,
  ogImage: () => seoComponent.value?.data?.image,
})

useHead({
  link: () => {
    const canonical = seoComponent.value?.data?.canonical
    return canonical
      ? [{ rel: "canonical", href: canonical }]
      : []
  },
})
</script>

<style>
html {
  scroll-behavior: smooth;
}
</style>
