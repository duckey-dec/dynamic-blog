<template>
  <div
    v-if="resolved"
    :id="anchorId"
    class="scroll-mt-24"
  >
    <component
      :is="resolved"
      :data="component.data || {}"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { PageComponent } from "~/composables/useBlogPage";

import BlogHead from "./Head.vue";
import BlogKeyNote from "./KeyNote.vue";
import BlogDescription from "./Description.vue";
import BlogFaq from "./Faq.vue";
import DynamicForm from "./DynamicForm.vue";

// Hide blog-title because Head.vue already contains the title section.
const componentMap: Record<string, any> = {
  "blog-head": BlogHead,
  "blog-key-note": BlogKeyNote,
  "blog-description": BlogDescription,
  "index-faq": BlogFaq,
  // NEW
  "dynamic-form": DynamicForm,
};

const props = defineProps<{
  component: PageComponent;
  index?: number;
}>();

const resolved = computed(() => {
  return componentMap[props.component.definition.slug];
});

const anchorId = computed(() =>
  typeof props.index === "number"
    ? `section-${props.index + 1}`
    : undefined
);
</script>