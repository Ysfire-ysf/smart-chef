import { createRouter, createWebHashHistory } from 'vue-router'
import FridgeView from '../views/FridgeView.vue'
import CookView from '../views/CookView.vue'
import RecipesView from '../views/RecipesView.vue'
import ListView from '../views/ListView.vue'

// GitHub Pages 部署用 hash 模式，免服务端配置
const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', redirect: '/cook' },
    { path: '/cook', name: 'cook', component: CookView, meta: { title: '今日吃啥' } },
    { path: '/fridge', name: 'fridge', component: FridgeView, meta: { title: '我的冰箱' } },
    { path: '/recipes', name: 'recipes', component: RecipesView, meta: { title: '菜谱库' } },
    { path: '/list', name: 'list', component: ListView, meta: { title: '购物清单' } }
  ]
})

router.afterEach(function (to) {
  document.title = (to.meta.title ? to.meta.title + ' · ' : '') + '食慧 SmartChef'
})

export default router
