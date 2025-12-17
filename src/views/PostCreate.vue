<template>
  <MainLayout>
    <h1 class="text-xl mb-4">Tambah Post</h1>

    <form @submit.prevent="submit">
      <input v-model="title" placeholder="Judul" class="border p-2 mb-2 w-full" />

      <textarea v-model="content" placeholder="Isi" class="border p-2 mb-2 w-full"></textarea>

      <SubmitButton
        class="mt-4 w-lg bg-[#146b6a] text-white font-semibold"
        label="Simpan"
      ></SubmitButton>
    </form>
  </MainLayout>
</template>

<script setup>
  import { ref } from 'vue';
  import api from '../services/api';
  import { useRouter } from 'vue-router';
  import SubmitButton from '@/components/SubmitButton.vue';
  import MainLayout from '@/components/template/MainLayout.vue';

  const title = ref('');
  const content = ref('');
  const router = useRouter();

  const submit = async () => {
    try {
      await api.post('/posts', {
        title: title.value,
        content: content.value,
      });

      alert('Post berhasil disimpan');
      router.push('/posts');
    } catch (e) {
      console.error(e);
      alert('Gagal simpan post');
    }
  };
</script>
