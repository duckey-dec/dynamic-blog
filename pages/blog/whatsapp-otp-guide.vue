<template>
  <section id="templates">
    <h2 class="text-3xl font-bold mb-8">
      Sample OTP Templates
    </h2>

    <div class="space-y-6">

      <div
        class="bg-gray-900 text-green-400 rounded-xl p-6 font-mono whitespace-pre-line"
        v-pre
      >
Your login code for {{ Business Name }} is {{1}}

Valid for {{2}} minutes.

Do not share this code.
      </div>

      <div
        class="bg-gray-900 text-green-400 rounded-xl p-6 font-mono whitespace-pre-line"
        v-pre
      >
Your transaction verification code is {{1}}

Valid for {{2}} minutes.
      </div>

    </div>
  </section>
</template>