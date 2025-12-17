import { createRouter, createWebHistory } from 'vue-router';
import Login from '@/views/Login2.vue';
import HomeView from '@/views/HomeView.vue';
import PostList from '@/views/PostList.vue';
import PostCreate from '@/views/PostCreate.vue';
import ProductList from '@/views/Product/ProductList.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: Login,
      meta: { guest: true },
    },
    {
      path: '/',
      name: 'Dashboard',
      component: HomeView,
      meta: { requiresAuth: true },
    },
    {
      path: '/posts',
      name: 'Post',
      component: PostList,
      meta: { requiresAuth: true },
    },
    {
      path: '/posts/create',
      name: 'Post/Create',
      component: PostCreate,
      meta: { requiresAuth: true },
    },
    {
      path: '/products',
      name: 'Product',
      component: ProductList,
      meta: { requiresAuth: true },
    },
  ],
});

/* ===========================
   ROUTE GUARD DITARUH DI SINI
=========================== */
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token');

  // belum login tapi mau ke halaman protected
  if (to.meta.requiresAuth && !token) {
    return next({ name: 'login' });
  }

  // sudah login tapi buka login lagi
  if (to.meta.guest && token) {
    return next({ name: 'dashboard' });
  }

  next();
});

export default router;
