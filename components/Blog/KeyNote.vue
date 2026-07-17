<template>
  <section class="max-w-7xl mx-auto px-6 lg:px-8 py-8">

    <div
      class="overflow-hidden rounded-3xl bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 shadow-2xl"
    >

      <!-- Header -->
      <div class="px-8 md:px-12 pt-10 pb-8 border-b border-white/10">

        <div class="flex items-center gap-4">

          <div
            class="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center text-3xl"
          >
            📑
          </div>

          <div>

            <h2 class="text-3xl font-extrabold text-white">
              {{ data.title || "Quick Overview" }}
            </h2>

            <p class="text-blue-100 mt-1">
              Jump directly to any section of this guide.
            </p>

          </div>

        </div>

      </div>

      <!-- Navigation Grid -->
      <div class="p-8 md:p-10">

        <div class="grid md:grid-cols-2 gap-5">

          <a
            v-for="(item, index) in notes"
            :key="index"
            :href="'#section-' + (index + 1)"
            class="group flex items-center justify-between rounded-2xl bg-white/10 hover:bg-white transition-all duration-300 p-5 backdrop-blur border border-white/10 hover:shadow-xl"
          >

            <div class="flex items-center gap-4">

              <div
                class="flex h-11 w-11 items-center justify-center rounded-full bg-white text-blue-700 font-bold text-lg group-hover:bg-blue-600 group-hover:text-white transition"
              >
                {{ index + 1 }}
              </div>

              <div>

                <p
                  class="font-semibold text-white group-hover:text-slate-900 transition"
                >
                  {{ item.note }}
                </p>

              </div>

            </div>

            <svg
              class="w-5 h-5 text-white group-hover:text-blue-600 group-hover:translate-x-1 transition-all"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>

          </a>

        </div>

      </div>

    </div>

  </section>
</template>

<script setup lang="ts">
import { computed } from "vue";

interface Note {
  note: string;
}

const props = defineProps<{
  data: {
    title?: string;
    notes?: Note[];
  };
}>();

const notes = computed(() => props.data?.notes ?? []);
</script>

<style scoped>
a {
  text-decoration: none;
}
</style>