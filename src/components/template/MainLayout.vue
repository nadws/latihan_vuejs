<template>
  <div class="flex h-screen bg-gray-100">
    <!-- Sidebar -->

    <Sidebar />

    <!-- Main content -->
    <div class="flex-1 flex flex-col">
      <!-- Navbar -->
      <Navbar />
      <!-- Content -->
      <main class="flex-1 p-6 overflow-auto">
        <slot></slot>
      </main>
    </div>
  </div>
</template>

<script setup>
  import Sidebar from '@/components/template/Sidebar.vue';
  import Navbar from '@/components/template/Navbar.vue';
</script>

<script>
  export default {
    name: 'AdminDashboard',
  };
</script>

<style scoped>
  /* optional custom scrollbar */
  main::-webkit-scrollbar {
    width: 8px;
  }
  main::-webkit-scrollbar-thumb {
    background-color: rgba(0, 0, 0, 0.2);
    border-radius: 4px;
  }
</style>
