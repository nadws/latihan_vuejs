<template>
  <header class="h-19 bg-white shadow flex items-center px-6 justify-between">
    <div class="text-xl font-semibold">{{ $route.name }}</div>
    <div class="flex items-center space-x-4">
      <button class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">Action</button>
      <div class="w-10 h-10 rounded-full bg-gray-300"></div>
    </div>
  </header>
</template>
