<template>
  <section class="max-w-7xl mx-auto px-6 py-24">

    <!-- Heading -->
    <div class="text-center mb-16">

      <span
        class="inline-block px-4 py-2 rounded-full bg-blue-100 text-blue-700 font-semibold text-sm mb-4"
      >
        More Resources
      </span>

      <h2 class="text-4xl md:text-5xl font-black text-slate-900">
        Related Articles
      </h2>

      <p class="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
        Continue exploring our latest guides about WhatsApp Business,
        customer engagement, messaging automation and marketing.
      </p>

    </div>

    <!-- Cards -->
    <div class="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

      <article
        v-for="blog in blogs"
        :key="blog.title"
        class="group overflow-hidden rounded-3xl bg-white border border-slate-200 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
      >

        <!-- Image -->
        <div class="relative overflow-hidden">

          <img
            :src="blog.image"
            :alt="blog.title"
            class="h-60 w-full object-cover group-hover:scale-110 transition duration-700"
          />

          <div
            class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"
          ></div>

          <span
            class="absolute top-5 left-5 bg-white text-blue-700 px-4 py-2 rounded-full text-xs font-bold shadow"
          >
            {{ blog.category }}
          </span>

        </div>

        <!-- Content -->
        <div class="p-8">

          <div
            class="flex items-center gap-3 text-sm text-slate-500 mb-4"
          >
            <span>{{ blog.date }}</span>

            <span>•</span>

            <span>{{ blog.readTime }}</span>
          </div>

          <h3
            class="text-2xl font-extrabold text-slate-900 leading-snug group-hover:text-blue-600 transition"
          >
            {{ blog.title }}
          </h3>

          <p
            class="mt-4 text-slate-600 leading-8"
          >
            {{ blog.description }}
          </p>

          <button
            class="mt-8 inline-flex items-center gap-2 text-blue-600 font-bold hover:gap-4 transition-all"
          >
            Read Article

            <span>→</span>
          </button>

        </div>

      </article>

    </div>

  </section>
</template>

<script setup lang="ts">
const blogs = [
  {
    title: "WhatsApp Marketing Guide",
    description:
      "Learn proven strategies for growing your business using WhatsApp campaigns, broadcasts and automation.",
    image:
      "https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=900",
    category: "Marketing",
    date: "12 Jul 2026",
    readTime: "6 min read",
  },

  {
    title: "Bulk SMS vs WhatsApp",
    description:
      "Compare SMS and WhatsApp to discover which communication channel delivers better engagement and ROI.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900",
    category: "Comparison",
    date: "10 Jul 2026",
    readTime: "5 min read",
  },

  {
    title: "WhatsApp Business API Explained",
    description:
      "Everything you need to know about WhatsApp Business API, authentication, templates and automation.",
    image:
      "https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=900",
    category: "Guide",
    date: "08 Jul 2026",
    readTime: "8 min read",
  },
];
</script>