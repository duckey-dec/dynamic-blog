<template>
  <div class="max-w-3xl mx-auto px-6 py-10">
    <h2
      v-if="data.title"
      class="text-3xl font-bold mb-6"
    >
      {{ data.title }}
    </h2>

    <form
      class="space-y-5"
      @submit.prevent="submitForm"
    >
      <div
        v-for="field in data.fields"
        :key="field.name"
      >
        <label class="block mb-2 font-medium">
          {{ field.label }}
        </label>

        <!-- Textarea -->
        <textarea
          v-if="field.type === 'textarea'"
          v-model="form[field.name]"
          :placeholder="field.placeholder"
          class="w-full border rounded-lg p-3"
          rows="5"
        />

        <!-- Select -->
        <select
          v-else-if="field.type === 'select'"
          v-model="form[field.name]"
          class="w-full border rounded-lg p-3"
        >
          <option value="">
            Select
          </option>

          <option
            v-for="option in field.options"
            :key="option"
            :value="option"
          >
            {{ option }}
          </option>
        </select>

        <!-- Input -->
        <input
          v-else
          v-model="form[field.name]"
          :type="field.type"
          :placeholder="field.placeholder"
          class="w-full border rounded-lg p-3"
        />
      </div>

      <button
        class="bg-blue-600 text-white px-6 py-3 rounded-lg"
      >
        Submit
      </button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { reactive } from "vue";

const props = defineProps({
  data: {
    type: Object,
    required: true,
  },
});

const form = reactive<Record<string, any>>({});

const submitForm = () => {
  console.log(form);

  alert("Form Submitted");
};
</script>