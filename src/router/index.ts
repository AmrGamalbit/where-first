import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import ExploreView from '@/views/ExploreView.vue'
import CompareView from '@/views/CompareView.vue'
import PlannerView from '@/views/PlannerView.vue'
import CurrencyView from '@/views/CurrencyView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: HomeView,
    },
    {
      path: '/explore',
      component: ExploreView,
    },
    {
      path: '/compare',
      component: CompareView,
    },
    {
      path: '/planner',
      component: PlannerView,
    },
    {
      path: '/currency',
      component: CurrencyView,
    },
  ],
})

export default router
