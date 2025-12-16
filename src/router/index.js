import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import Login from '../views/Login.vue'; // ✅ WAJIB
import PostCreate from '../views/PostCreate.vue'; // ✅ WAJIB
import PostList from '../views/PostList.vue'; // ✅ WAJIB
import Tes from '../views/Testing.vue';
import Login2 from '@/views/Login2.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/AboutView.vue'),
    },
    {
      path: '/login',
      name: 'login',
      component: Login,
    },
    {
      path: '/posts',
      name: 'post-list',
      component: PostList,
    },
    {
      path: '/posts/create',
      name: 'post-create',
      component: PostCreate,
    },
    {
      path: '/tes',
      name: 'tes',
      component: Tes,
    },
    {
      path: '/login2',
      name: 'login2',
      component: Login2,
    },
  ],
});

export default router;
