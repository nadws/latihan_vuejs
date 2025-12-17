<template>
  <aside class="w-64 bg-white shadow-md flex flex-col">
    <div class="p-6 text-xl font-bold border-b border-gray-200">KasirKu</div>
    <nav class="flex-1 p-4 space-y-2">
      <RouterLink class="block px-4 py-2 rounded hover:bg-gray-200" to="/">Home</RouterLink>
      <RouterLink class="block px-4 py-2 rounded hover:bg-gray-200" to="/posts">Post</RouterLink>
      <RouterLink class="block px-4 py-2 rounded hover:bg-gray-200" to="/products"
        >Product List</RouterLink
      >
    </nav>
    <div class="p-4 border-t">Logout</div>
  </aside>
</template>
