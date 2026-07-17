<template>
  <button
    v-show="show"
    @click="scrollTop"
    class="fixed bottom-6 right-6 bg-blue-600 text-white w-12 h-12 rounded-full shadow-lg hover:bg-blue-700 transition"
  >
    ↑
  </button>
</template>

<script setup lang="ts">
const show = ref(false);

const handleScroll = () => {
  show.value = window.scrollY > 300;
};

const scrollTop = () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};

onMounted(() => {
  window.addEventListener("scroll", handleScroll);
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>