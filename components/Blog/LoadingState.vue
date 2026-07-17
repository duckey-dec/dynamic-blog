<template>
  <section
    class="flex min-h-[60vh] flex-col items-center justify-center px-6 py-24"
    aria-live="polite"
    aria-busy="true"
  >
    <!-- Spinner -->
    <div
      class="h-14 w-14 animate-spin rounded-full border-4 border-slate-200 border-t-brand-600"
    />

    <!-- Text -->
    <h2 class="mt-6 text-lg font-semibold text-slate-900">
      Loading article...
    </h2>

    <p class="mt-2 max-w-sm text-center text-sm text-slate-500">
      Please wait while we prepare the latest content for you.
    </p>
  </section>
</template>