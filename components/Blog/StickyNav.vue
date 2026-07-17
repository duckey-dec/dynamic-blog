<template>
  <nav
    v-if="items.length > 0"
    class="sticky top-[72px] z-40 border-b border-slate-200 bg-white/95 backdrop-blur shadow-sm"
    aria-label="Article navigation"
  >
    <div class="mx-auto max-w-7xl px-6">
      <div
        class="flex gap-6 overflow-x-auto py-4 scrollbar-hide whitespace-nowrap"
      >
        <a
          v-for="(item, index) in items"
          :key="index"
          :href="`#section-${index + 1}`"
          class="text-sm font-medium text-slate-600 transition-colors hover:text-brand-600"
        >
          {{ item }}
        </a>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    items?: string[]
  }>(),
  {
    items: () => []
  }
)

const items = props.items
</script>

<style scoped>
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}

.scrollbar-hide {
  scrollbar-width: none;
  -ms-overflow-style: none;
}
</style>