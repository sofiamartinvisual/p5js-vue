import { createRouter, createWebHashHistory } from 'vue-router'
import Dashboard from '../Dashboard.vue'

export const router = createRouter({
    history: createWebHashHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'home',
            component: Dashboard
        }
    ]
})