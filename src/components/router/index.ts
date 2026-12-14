import { createRouter, createWebHashHistory } from 'vue-router'
import Dashboard from '../Dashboard.vue'
import EjemploUno from '../EjemploUno.vue'
import EjemploDos from '../EjemploDos.vue'
import PlantillaBase from '../PlantillaBase.vue'
import EjemploTres from '../EjemploTres.vue'
import EjemploCuatro from '../EjemploCuatro.vue'
import EjemploCinco from '../EjemploCinco.vue'
import EjemeploSeis from '../EjemeploSeis.vue'
import EjemeploSiete from '../EjemeploSiete.vue'

export const links = [
    { name: 'Ejemplo 1', to: "ejemplo-1", component: EjemploUno },
    { name: 'Ejemplo 2', to: "ejemplo-2", component: EjemploDos },
    { name: 'Ejemplo 3', to: "ejemplo-3", component: EjemploTres },
    { name: 'Ejemplo 4', to: "ejemplo-4", component: EjemploCuatro },
    { name: 'Ejemplo 5', to: "ejemplo-5", component: EjemploCinco },
    { name: 'Ejemplo 6', to: "ejemplo-6", component: EjemeploSeis },
    { name: 'Ejemplo 7', to: "ejemplo-7", component: EjemeploSiete },
    { name: 'Plantilla Base', to: "plantilla", component: PlantillaBase },
    
]

export const router = createRouter({
    history: createWebHashHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'home',
            component: Dashboard,
            children: [
                ...links.map( route => ({
                    path: `${route.to}`,
                    name: route.name,
                    component: route.component
                }))
            ]
        }
    ]
})