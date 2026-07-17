<template>
  <div class="flex flex-col items-center justify-center gap-4 py-32 px-4 text-center">
    <div class="h-14 w-14 rounded-full bg-red-50 flex items-center justify-center">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        class="h-7 w-7 text-red-500"
        fill="none"
        viewBox="0 0 24 24"
        stroke-width="1.5"
        stroke="currentColor"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
        />
      </svg>
    </div>

    <h2 class="text-lg font-semibold text-gray-900">We couldn't load this article</h2>

    <p class="text-sm text-gray-500 max-w-md">
      {{ message || "Something went wrong while fetching the page data." }}
    </p>

    <button
      class="mt-2 inline-flex items-center rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700 transition-colors"
      @click="$emit('retry')"
    >
      Try again
    </button>
  </div>
</template>

<script setup lang="ts">
defineProps<{ message?: string }>();
defineEmits<{ (e: "retry"): void }>();
</script>
