<style>
  .dot {
    font-size: 20px;
  }
</style>
<template>
  <MainLayout>
    <div class="overflow-x-auto">
      <Button v-if="auth.can('create post')" class="bg-blue-500 text-white px-4 py-2 mb-4">
        <RouterLink to="/posts/create">Tambah Data</RouterLink>
      </Button>
      <input
        v-model="search"
        @input="handleSearch"
        type="text"
        placeholder="Cari title / content..."
        class="border px-3 py-2 mb-4 w-full max-w-sm rounded float-end"
      />

      <div v-if="loading" ref="loader" class="flex items-center gap-2 mb-4 text-blue-500">
        <span class="dot">●</span>
        <span class="dot">●</span>
        <span class="dot">●</span>
        <span class="text-sm">Loading...</span>
      </div>

      <table class="min-w-full border border-gray-300">
        <thead class="bg-gray-100" style="border: 1px solid #ccc">
          <tr>
            <th class="border px-3 py-2 text-left">No</th>
            <th class="border px-3 py-2 text-left">Name</th>
            <th class="border px-3 py-2 text-left">Sku</th>
            <th class="border px-3 py-2 text-left">Stok</th>
            <th class="border px-3 py-2 text-left">Price</th>
            <th class="border px-3 py-2 text-center">Aksi</th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="(post, index) in posts" :key="post.id" class="hover:bg-gray-50">
            <td class="border px-3 py-2">
              {{ (page - 1) * perPage + index + 1 }}
            </td>
            <td class="border px-3 py-2">
              {{ post.name }}
            </td>
            <td class="border px-3 py-2">
              {{ post.sku }}
            </td>
            <td class="border px-3 py-2">
              {{ post.stok ?? 0 }}
            </td>
            <td class="border px-3 py-2">
              {{ post.sell_price }}
            </td>
            <td class="border px-3 py-2 text-center space-x-2">
              <button
                v-if="auth.can('edit post')"
                class="bg-yellow-500 text-white px-2 py-1 rounded text-sm"
              >
                Edit
              </button>

              <button
                v-if="auth.user?.roles.includes('admin')"
                class="bg-red-500 text-white px-2 py-1 rounded text-sm"
                @click="deletePost(post.id)"
              >
                Delete
              </button>
            </td>
          </tr>

          <tr v-if="posts.length === 0">
            <td colspan="4" class="text-center py-4">Tidak ada data</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- PAGINATION -->
    <div class="mt-4 flex items-center gap-3">
      <button class="px-3 py-1 border rounded" :disabled="page === 1" @click="changePage(page - 1)">
        Prev
      </button>

      <span>Page {{ page }} / {{ lastPage }}</span>

      <button
        class="px-3 py-1 border rounded"
        :disabled="page === lastPage"
        @click="changePage(page + 1)"
      >
        Next
      </button>
    </div>
  </MainLayout>
</template>

<script setup>
  import { ref, onMounted } from 'vue';
  import api from '@/services/api';
  import { useAuthStore } from '@/stores/auth';

  import gsap from 'gsap';
  import MainLayout from '@/components/template/MainLayout.vue';
  import Button from '@/components/Button.vue';

  const auth = useAuthStore();

  const posts = ref([]);
  const page = ref(1);
  const lastPage = ref(1);
  const perPage = ref(5); // HARUS sama dengan Laravel paginate()

  const fetchPosts = async () => {
    try {
      const res = await api.get('/products', {
        params: { page: page.value, search: search.value },
      });

      posts.value = res.data.data;
      lastPage.value = res.data.last_page;

      gsap.from('tbody tr', {
        opacity: 0,
        y: 10,
        duration: 0.4,
        stagger: 0.05,
      });
    } catch (e) {
      console.error(e);
    }
  };

  const changePage = (newPage) => {
    page.value = newPage;
    fetchPosts();
  };

  const deletePost = async (id) => {
    if (!confirm('Yakin mau hapus post ini?')) return;

    try {
      await api.delete(`/posts/${id}`);

      alert('Post berhasil dihapus');

      // reload data
      fetchPosts();
    } catch (e) {
      console.error(e);
      alert('Gagal hapus post');
    }
  };

  const loading = ref(false);

  const search = ref('');
  let timeout;

  const handleSearch = () => {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      page.value = 1;
      fetchPosts();
    }, 400);
  };

  const loader = ref(null);

  const animateLoader = () => {
    gsap.fromTo(
      loader.value.querySelectorAll('.dot'),
      { y: 0, opacity: 0.3 },
      {
        y: -8,
        opacity: 1,
        stagger: 0.15,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut',
      }
    );
  };

  onMounted(fetchPosts);
</script>
