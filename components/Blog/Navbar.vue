<template>
  <header class="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200">
    <div class="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

      <!-- Logo -->
      <NuxtLink to="/" class="flex items-center gap-3">
        <img
          src="/images/yugme-logo.png"
          alt="Yugme"
          class="h-11 w-auto"
        />
      </NuxtLink>

      <!-- Navigation -->
      <nav class="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-700">

        <NuxtLink
          to="/"
          class="hover:text-blue-600 transition"
        >
          Home
        </NuxtLink>

        <span class="text-slate-500">
          Products
        </span>

        <span class="text-slate-500">
          Pricing
        </span>

        <span class="text-blue-600 font-semibold">
          Blog
        </span>

        <span class="text-slate-500">
          Contact
        </span>

      </nav>

      <!-- Right Buttons -->
      <div class="flex items-center gap-4">

        <button
          class="hidden md:flex items-center px-4 py-2 rounded-xl border border-slate-300 hover:bg-slate-100 transition"
        >
          Login
        </button>

        <button
          class="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl shadow-lg hover:scale-105 transition"
        >
          Start Free
        </button>

      </div>

    </div>
  </header>
</template>

<script setup lang="ts">
// No script needed
</script>