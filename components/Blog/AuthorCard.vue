<template>
  <section class="max-w-6xl mx-auto px-6 py-24">

    <div
      class="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-white via-slate-50 to-blue-50 border border-slate-200 shadow-xl"
    >

      <!-- Background Decoration -->
      <div
        class="absolute -top-16 -right-16 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-40"
      ></div>

      <div class="relative p-10 md:p-14">

        <div class="flex flex-col lg:flex-row items-center gap-10">

          <!-- Author Image -->
          <div class="relative">

            <img
              :src="author.image"
              :alt="author.name"
              class="w-40 h-40 rounded-full object-cover border-4 border-white shadow-2xl"
            />

            <!-- Verified Badge -->
            <div
              class="absolute bottom-2 right-2 w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white shadow-lg"
            >
              ✓
            </div>

          </div>

          <!-- Author Details -->
          <div class="flex-1 text-center lg:text-left">

            <span
              class="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold"
            >
              ✍ Meet the Author
            </span>

            <h2
              class="mt-5 text-4xl md:text-5xl font-black text-slate-900"
            >
              {{ author.name }}
            </h2>

            <p
              class="mt-3 text-blue-600 font-semibold text-lg"
            >
              {{ author.role }}
            </p>

            <p
              class="mt-6 text-slate-600 leading-8 text-lg max-w-3xl"
            >
              {{ author.bio }}
            </p>

            <!-- Stats -->
            <div
              class="flex flex-wrap justify-center lg:justify-start gap-4 mt-8"
            >

              <div
                class="bg-white px-5 py-3 rounded-xl border border-slate-200 shadow-sm"
              >
                <p class="text-xs uppercase text-slate-500">
                  Experience
                </p>

                <p class="font-bold text-slate-900">
                  10+ Years
                </p>
              </div>

              <div
                class="bg-white px-5 py-3 rounded-xl border border-slate-200 shadow-sm"
              >
                <p class="text-xs uppercase text-slate-500">
                  Articles
                </p>

                <p class="font-bold text-slate-900">
                  250+
                </p>
              </div>

              <div
                class="bg-white px-5 py-3 rounded-xl border border-slate-200 shadow-sm"
              >
                <p class="text-xs uppercase text-slate-500">
                  Expertise
                </p>

                <p class="font-bold text-slate-900">
                  WhatsApp API
                </p>
              </div>

            </div>

            <!-- Buttons -->
            <div
              class="flex flex-wrap justify-center lg:justify-start gap-4 mt-8"
            >

              <button
                class="px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
              >
                View Profile
              </button>

              <button
                class="px-6 py-3 rounded-xl border border-slate-300 bg-white font-semibold hover:bg-slate-100 transition"
              >
                More Articles
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>

  </section>
</template>

<script setup lang="ts">
defineProps<{
  author: {
    name: string
    role: string
    bio: string
    image: string
  }
}>()
</script>