<template>
  <section class="max-w-4xl mx-auto px-6 lg:px-8 py-12">
    <article
      v-for="(block, index) in blocks"
      :key="`${block.image || 'content'}-${index}`"
      class="mb-14 last:mb-0"
    >
      <!-- Image -->
      <figure v-if="block.image" class="mb-8">
        <img
          :src="block.image"
          :alt="block.image_title || 'Blog illustration'"
          loading="lazy"
          decoding="async"
          class="w-full rounded-2xl object-cover shadow-lg"
        />

        <figcaption
          v-if="block.image_title"
          class="mt-3 text-sm text-center text-slate-500"
        >
          {{ block.image_title }}
        </figcaption>
      </figure>

      <!-- Rich Content -->
      <div
        class="rich-content prose prose-lg max-w-none prose-slate"
        v-html="richTextToHtml(block.content)"
      />
    </article>
  </section>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { richTextToHtml } from "~/utils/richtext";

interface DescriptionBlock {
  content: string;
  image?: string | null;
  image_title?: string | null;
}

const props = defineProps<{
  data: {
    description?: DescriptionBlock[];
  };
}>();

const blocks = computed(() => props.data.description ?? []);
</script>