import { createRouter, createWebHashHistory } from 'vue-router'
import PortfolioLayout from '@/layouts/PortfolioLayout.vue'

export const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: PortfolioLayout,
      children: [
        {
          path: '',
          name: 'home',
          component: () => import('@/pages/home/Home.vue'),
        },
        {
          path: 'proyectos/:slug',
          name: 'project-detail',
          component: () => import('@/pages/ProjectDetail.vue'),
        },
        {
          path: 'sobre-mi',
          name: 'about',
          component: () => import('@/pages/About.vue'),
        },
        {
          path: 'contacto',
          name: 'contact',
          component: () => import('@/pages/Contact.vue'),
        },
      ],
    },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})