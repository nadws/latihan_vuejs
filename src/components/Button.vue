<template>
  <button class="btn relative overflow-hidden lg:px-4 lg:py-2 px-2 py-1 rounded-lg">
    <slot>{{ label }}</slot>
  </button>
</template>

<script setup>
  const props = defineProps({
    label: {
      type: String,
      default: 'Simpan',
    },
  });
</script>
