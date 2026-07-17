<template>
  <section class="max-w-4xl mx-auto px-6 py-12">
    <h2 class="text-3xl font-bold text-slate-900">
      {{ data.title || "Frequently Asked Questions" }}
    </h2>

    <p
      v-if="data.description"
      class="mt-3 text-slate-600"
    >
      {{ data.description }}
    </p>

    <div class="mt-8 space-y-4">
      <div
        v-for="(qa, i) in questions"
        :key="qa.question"
        class="rounded-xl border border-slate-200"
      >
        <button
          type="button"
          class="flex w-full items-center justify-between p-5 text-left font-semibold"
          @click="toggle(i)"
        >
          <span>{{ qa.question }}</span>

          <span
            class="transition-transform duration-300"
            :class="{ 'rotate-45': openIndex === i }"
          >
            +
          </span>
        </button>

        <Transition
          enter-active-class="transition-all duration-300"
          leave-active-class="transition-all duration-300"
        >
          <div
            v-show="openIndex === i"
            class="px-5 pb-5 text-slate-600"
          >
            {{ qa.answer }}
          </div>
        </Transition>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";

interface QA {
  question: string;
  answer: string;
}

const props = defineProps<{
  data: {
    title?: string;
    description?: string;
    questions?: QA[];
  };
}>();

const questions = computed(() => props.data.questions ?? []);

const openIndex = ref<number | null>(0);

function toggle(index: number) {
  openIndex.value = openIndex.value === index ? null : index;
}
</script>