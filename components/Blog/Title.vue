<template>
  <nav
    v-if="items.length"
    class="mx-auto max-w-7xl px-6 py-2 lg:px-10"
    aria-label="Breadcrumb"
  >
    <ol class="flex flex-wrap items-center gap-2 text-sm">
      <li
        v-for="(item, index) in items"
        :key="index"
        class="flex items-center gap-2"
      >
        <NuxtLink
          v-if="item.url"
          :to="item.url"
          class="text-slate-500 hover:text-blue-600"
        >
          {{ item.value }}
        </NuxtLink>

        <span
          v-else
          class="font-medium text-slate-800"
        >
          {{ item.value }}
        </span>

        <span
          v-if="index < items.length - 1"
          class="text-slate-400"
        >
          /
        </span>
      </li>
    </ol>
  </nav>
</template>

<script setup lang="ts">
import { computed } from "vue"

interface BreadcrumbItem {
  value: string
  url?: string | null
}

const props = defineProps<{
  title?: BreadcrumbItem[]
}>()

const items = computed(() => props.title ?? [])
</script>