<template>
  <div />
</template>

<script setup lang="ts">
// The original vanilla-JS app hardcoded a single article via an ENDPOINT/SLUG
// constant in main.js. We keep that as the default landing experience, while
// /blog/[slug].vue now supports any article.
const DEFAULT_SLUG = "complete-guide-for-businesses-on-sending-otp-messages";

await navigateTo(`/blog/${DEFAULT_SLUG}`, { redirectCode: 301 });
</script>
