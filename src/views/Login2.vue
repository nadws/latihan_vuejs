<template>
  <main
    class="min-h-screen relative overflow-hidden bg-gradient-to-br from-[#fff7ed] via-[#fef3c7] to-[#fde68a]"
  >
    <div class="flex justify-center items-center p-4">
      <div
        class="border-4 border-emerald-950 mt-16 w-full max-w-5xl h-[500px] rounded-2xl overflow-hidden bg-white"
      >
        <div class="grid grid-cols-1 h-full lg:grid-cols-2">
          <div class="p-6">
            <h1 class="font-bold text-2xl text-neutral-800 mt-20">Welcome Back!</h1>
            <p class="text-neutral-800 mb-6">Please login to your account</p>

            <form @submit.prevent="handleLogin">
              <input
                v-model="email"
                placeholder="Email"
                class="w-full p-3 mb-3 rounded-lg border border-gray-300 focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800 focus:outline-none transition"
              />

              <input
                v-model="password"
                type="password"
                placeholder="Password"
                class="w-full p-3 mb-3 rounded-lg border border-gray-300 focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800 focus:outline-none transition"
              />
              <div class="grid grid-cols-2 gap-2">
                <div>
                  <input type="checkbox" id="remember" name="remember" />
                  <label for="remember" class="text-sm lg:text-lg"> Remember me</label>
                </div>
                <a href="" class="text-red-700 text-end text-sm lg:text-lg">Forgot Password ?</a>
              </div>
              <div class="grid grid-cols-2 gap-2">
                <SubmitButton
                  class="mt-5 w-full bg-[#146b6a] text-white font-semibold"
                  label="Login"
                  successLabel="Terkirim"
                />
                <SubmitButton
                  class="mt-5 w-full border border-[#146b6a] text-[#146b6a] hover:bg-[#146b6a] hover:text-white font-semibold"
                  label="Create Account"
                  successLabel="Terkirim"
                />
              </div>
            </form>
          </div>
          <div class="h-full hidden lg:block">
            <img
              src="https://images.unsplash.com/photo-1587293852726-70cdb56c2866?q=80&w=1172&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt=""
              class="w-full h-full object-cover rounded-r-2xl"
            />
          </div>
        </div>
      </div>
    </div>
  </main>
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
