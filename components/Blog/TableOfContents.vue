<template>
  <aside class="sticky top-28 bg-white rounded-xl shadow p-6">
    <h3 class="font-bold mb-4">
      Table of Contents
    </h3>

    <ul class="space-y-2">
      <li
        v-for="item in items"
        :key="item"
      >
        {{ item }}
      </li>
    </ul>
  </aside>
</template>

<script setup lang="ts">
defineProps<{
  items: string[]
}>()
</script>