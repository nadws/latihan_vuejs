<template>
  <div class="p-6">
    <h2 class="text-2xl mb-4">Login</h2>

    <form @submit.prevent="handleLogin">
      <input v-model="email" placeholder="Email" class="border p-4 mb-2 w-2xl rounded-2xl" />
      <br />
      <input
        v-model="password"
        type="password"
        placeholder="Password"
        class="border p-4 mb-2 w-2xl rounded-2xl"
      />
      <br />

      <SubmitButton class="mt-4" label="Login" successLabel="Terkirim"></SubmitButton>
    </form>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { useAuthStore } from '../stores/auth';
  import { useRouter } from 'vue-router';
  import SubmitButton from '@/components/SubmitButton.vue';

  const email = ref('');
  const password = ref('');
  const auth = useAuthStore();
  const router = useRouter();

  const handleLogin = async () => {
    try {
      await auth.login(email.value, password.value);
      router.push('/posts'); // redirect setelah fetchMe sukses
    } catch (e) {
      console.error('Login error:', e.response || e);
      alert('Login gagal');
    }
  };
</script>
