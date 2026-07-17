<template>
  <section
    class="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-slate-50 via-white to-blue-50"
  >
    <!-- Background -->
    <div
      class="absolute -top-20 -right-20 h-96 w-96 rounded-full bg-blue-300/20 blur-3xl"
    />
    <div
      class="absolute -bottom-24 -left-20 h-[420px] w-[420px] rounded-full bg-indigo-300/20 blur-3xl"
    />
    <Breadcrumb
      :title="[
        { value: 'Home', url: '/' },
        { value: 'Blog', url: '/blog' },
        { value: data.title }
      ]"
    />
    <header class="relative max-w-7xl mx-auto px-6 lg:px-10 py-12">

      <div class="flex items-center justify-between mb-10">

        <!-- Brand -->
        <div class="flex items-center gap-3">
          <div
            class="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-xl font-bold text-white shadow-lg"
          >
            Y
          </div>

          <div>
            <p class="text-2xl font-black text-slate-900">
              Yugme
            </p>

            <p class="text-sm text-slate-500">
              Business Messaging Platform
            </p>
          </div>
        </div>

      </div>

      <div class="grid gap-12 lg:grid-cols-2 lg:items-center">

        <!-- Left -->
        <div>

          <!-- Category -->
          <div
            v-if="categories.length"
            class="mb-6"
          >
            <span
              class="inline-flex rounded-full bg-blue-600 px-5 py-2 text-sm font-semibold text-white shadow"
            >
              {{ categories[0].category_name }}
            </span>
          </div>

          <!-- Title -->
          <h1
            class="max-w-4xl text-4xl font-black leading-tight tracking-tight text-slate-900 md:text-5xl xl:text-6xl"
          >
            {{ data.title }}
          </h1>

          <!-- Tags -->
          <div class="mt-8 flex flex-wrap gap-3">
            <span
              class="rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700"
            >
              📱 WhatsApp
            </span>

            <span
              class="rounded-full bg-green-100 px-4 py-2 text-sm font-medium text-green-700"
            >
              🔐 OTP
            </span>

            <span
              class="rounded-full bg-purple-100 px-4 py-2 text-sm font-medium text-purple-700"
            >
              🚀 Business API
            </span>

            <span
              class="rounded-full bg-orange-100 px-4 py-2 text-sm font-medium text-orange-700"
            >
              💼 Guide
            </span>
          </div>

          <!-- Meta -->
          <div class="mt-8 flex flex-wrap gap-4">

            <div
              v-if="data.author"
              class="flex items-center gap-2 rounded-full bg-white px-5 py-3 shadow"
            >
              <Icon
                icon="mdi:account-circle"
                class="text-xl text-blue-600"
              />

              <span>{{ data.author }}</span>
            </div>

            <div
              v-if="data.read_time"
              class="flex items-center gap-2 rounded-full bg-white px-5 py-3 shadow"
            >
              <Icon
                icon="mdi:clock-outline"
                class="text-xl text-blue-600"
              />

              <span>{{ data.read_time }}</span>
            </div>

            <div
              v-if="data.verified_by"
              class="flex items-center gap-2 rounded-full bg-green-100 px-5 py-3 text-green-700 shadow"
            >
              <Icon
                icon="mdi:check-decagram"
                class="text-xl"
              />

              <span>Verified by {{ data.verified_by }}</span>
            </div>

          </div>

          <!-- Stats -->
          <div class="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">

            <div class="rounded-2xl bg-white p-5 text-center shadow">
              <div class="text-2xl font-bold text-blue-600">
                {{ data.read_time ?? "8 min" }}
              </div>

              <p class="mt-1 text-sm text-slate-500">
                Read Time
              </p>
            </div>

            <div class="rounded-2xl bg-white p-5 text-center shadow">
              <div class="text-2xl">
                ✔
              </div>

              <p class="mt-1 text-sm text-slate-500">
                Verified
              </p>
            </div>

            <div class="rounded-2xl bg-white p-5 text-center shadow">
              <div class="text-2xl font-bold text-green-600">
                API
              </div>

              <p class="mt-1 text-sm text-slate-500">
                WhatsApp
              </p>
            </div>

            <div class="rounded-2xl bg-white p-5 text-center shadow">
              <div class="text-2xl font-bold text-purple-600">
                Guide
              </div>

              <p class="mt-1 text-sm text-slate-500">
                Business
              </p>
            </div>

          </div>

          <!-- Buttons -->
          <div class="mt-12 flex flex-wrap gap-4">

            <button
              type="button"
              class="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg transition hover:bg-blue-700"
              @click="sharePage"
            >
              <Icon icon="mdi:share-variant" />
              Share
            </button>

            <button
              type="button"
              class="flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 font-semibold shadow transition hover:bg-slate-50"
              @click="copyLink"
            >
              <Icon icon="mdi:content-copy" />
              {{ copied ? "Copied!" : "Copy Link" }}
            </button>

          </div>

        </div>

        <!-- Right -->
        <div
          v-if="data.image"
          class="relative"
        >
          <div
            class="absolute inset-0 rounded-[40px] bg-blue-300/20 blur-3xl"
          />

          <div
            class="relative rounded-[36px] bg-white p-3 shadow-2xl"
          >
            <img
              :src="data.image"
              :alt="data.title"
              loading="eager"
              decoding="async"
              fetchpriority="high"
              class="aspect-video w-full rounded-[30px] object-cover transition duration-500 hover:scale-[1.02]"
            />
          </div>

        </div>

      </div>

    </header>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { Icon } from "@iconify/vue";
import Breadcrumb from "./Breadcrumb.vue";

const props = defineProps<{
  data: {
    image?: string | null;
    title: string;
    author?: string | null;
    category?: {
      category_name: string;
      category_url: string;
    }[];
    read_time?: string | null;
    verified_by?: string | null;
  };
}>();

const categories = computed(() => props.data.category ?? []);

const copied = ref(false);

const sharePage = async () => {
  if (!import.meta.client) return;

  const url = window.location.href;

  if (navigator.share) {
    await navigator.share({
      title: props.data.title,
      text: props.data.title,
      url,
    });
  } else {
    await copyLink();
  }
};

const copyLink = async () => {
  if (!import.meta.client) return;

  await navigator.clipboard.writeText(window.location.href);

  copied.value = true;

  setTimeout(() => {
    copied.value = false;
  }, 2000);
};
</script>