<template>
  <button
    ref="btn"
    @click="submit"
    class="btn relative overflow-hidden lg:px-8 lg:py-3 px-4 py-2 rounded-lg"
  >
    <span class="label lg:text-lg text-sm">{{ label }}</span>

    <!-- spinner -->
    <span class="spinner absolute inset-0 flex items-center justify-center opacity-0"> ⏳ </span>
  </button>
</template>

<script setup>
  import { ref } from 'vue';
  import gsap from 'gsap';

  const btn = ref(null);
  let loading = false;

  const submit = () => {
    if (loading) return;
    loading = true;

    const tl = gsap.timeline();

    // shrink button
    tl.to(btn.value, {
      width: 48,
      duration: 0.3,
      ease: 'power2.inOut',
    });

    // hide text, show spinner
    tl.to('.label', { opacity: 0, duration: 0.2 }, '<');
    tl.to('.spinner', { opacity: 1, duration: 0.2 }, '<');

    // fake loading
    tl.to({}, { duration: 1 });

    // success
    tl.to('.spinner', { opacity: 0, duration: 0.2 });
    tl.to(btn.value, {
      backgroundColor: '#22c55e',
      width: 120,
      duration: 0.3,
    });
    tl.to('.label', {
      opacity: 1,
      textContent: 'Success',
      duration: 0.2,
    });
  };

  const props = defineProps({
    label: {
      type: String,
      default: 'Submit',
    },
    successLabel: {
      type: String,
      default: 'Success',
    },
  });
</script>
