<script setup lang="ts">
import { links } from './router';
import { RouterLink } from 'vue-router';


</script>

<template>
    <nav class="bg-white border border-b border-gray-200 fixed z-30 w-full ">
    <div class="px-5 py-2">
        <div class="flex">
            <span class="text-xl font-bold flex">   
            P5js
            </span>

            <div class="ml-auto bg-blue-500 text-white rounded-full w-10 h-10 flex items-center justify-center">
            FC
            </div>
        </div>
    </div>
    </nav>

    <aside class="fixed hidden lg:flex flex-col h-full w-56 top-0 left-0 pt-14 shrink-0 ">
        <div class="flex-1 flex flex-col min-h-0 border border-gray-200 bg-white pt-5  pb-4 overflow-y-auto px-1">
             <ul class="space-y-2 pb-2 pl-4 ">
                <li v-for="link in links" :key="link.to">
                <RouterLink 
                :to="`/${link.to}`" 
                active-class="font-semibold text-blue"
                >{{ link.name }}
                </RouterLink>
                </li>
             </ul>
         </div>
    </aside>

    <div class="pt-14 min-h-[calc(100vh-50px)] lg:w-[calc(100%-14rem)] w-full bg-gray-200 relative overflow-y-auto lg:ml-56">
        <RouterView />
    </div>

</template>

<style scoped>

</style>