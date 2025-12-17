<template>
  <aside class="w-64 bg-emerald-600 shadow-md flex flex-col border-2 border-emerald-950">
    <div class="p-6 text-xl font-bold border-b border-gray-200 text-white">KasirKu</div>
    <nav class="flex-1 p-4 space-y-2">
      <RouterLink
        class="block px-4 py-2 text-white rounded hover:bg-emerald-900"
        active-class="active"
        to="/"
      >
        Home
      </RouterLink>
      <RouterLink
        class="block px-4 py-2 text-white rounded hover:bg-emerald-900"
        active-class="active"
        to="/posts"
        >Post</RouterLink
      >
      <RouterLink
        class="block px-4 py-2 text-white rounded hover:bg-emerald-900"
        active-class="active"
        to="/products"
        >Product List</RouterLink
      >
    </nav>
    <div class="p-4 border-t text-white">Logout</div>
  </aside>
</template>
