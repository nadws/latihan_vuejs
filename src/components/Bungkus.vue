<template>
  <!-- LOADER -->
  <header>
    <div class="p-4">
      <nav class="flex justify-center items-center gap-6 p-4 border-2">
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/about">About</RouterLink>
        <RouterLink to="/login">Login</RouterLink>
        <RouterLink to="/posts">Post</RouterLink>
        <RouterLink to="/tes">Tes</RouterLink>
      </nav>
    </div>
  </header>
  <div
    v-if="loading"
    class="loader fixed inset-0 z-50 bg-slate-950 flex flex-col items-center justify-center"
  >
    <h1 class="loader-text text-white text-3xl font-bold mb-6">Loading Website</h1>

    <!-- PROGRESS BAR -->
    <div class="w-64 h-1 bg-white/20 overflow-hidden rounded">
      <div class="bar h-full bg-indigo-500 w-0"></div>
    </div>
  </div>

  <!-- CONTENT -->
  <div v-show="!loading" class="content p-6">
    <slot></slot>
  </div>
</template>

<script setup>
  import { RouterLink } from 'vue-router';

  import { ref, onMounted } from 'vue';
  import gsap from 'gsap';

  const loading = ref(true);

  onMounted(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        loading.value = false;
      },
    });

    // Text masuk
    tl.from('.loader-text', {
      opacity: 0,
      y: 20,
      duration: 0.6,
      ease: 'power3.out',
    });

    // Progress bar jalan
    tl.to('.bar', {
      width: '100%',
      duration: 1.5,
      ease: 'power2.out',
    });

    // Loader keluar ke atas
    tl.to(
      '.loader',
      {
        y: '-100%',
        duration: 1,
        ease: 'power4.inOut',
      },
      '+=0.2'
    );
  });
</script>
