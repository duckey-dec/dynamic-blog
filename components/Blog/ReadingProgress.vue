<template>
  <div
    class="fixed top-0 left-0 h-1 bg-blue-600 z-50 transition-all duration-150"
    :style="{ width: progress + '%' }"
  ></div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";

const progress = ref(0);

const updateProgress = () => {
  const scrollTop = window.scrollY;
  const height =
    document.documentElement.scrollHeight - window.innerHeight;

  progress.value = height > 0 ? (scrollTop / height) * 100 : 0;
};

onMounted(() => {
  updateProgress();
  window.addEventListener("scroll", updateProgress);
});

onUnmounted(() => {
  window.removeEventListener("scroll", updateProgress);
});
</script>