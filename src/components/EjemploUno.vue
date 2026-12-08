<script setup lang="ts">
import { onMounted } from 'vue';
import { useP5 } from '../composables/useP5';
import p5 from 'p5';

const { continents } = useP5((p: p5) => {

    p.setup = () => {
        p.createCanvas(640, 480);
    };

    p.draw = () => {
        p.background(190);
        p.fill(0);
        p.noStroke();
        p.circle(320, 240, 200);
    };

});

onMounted(() => {
    console.log(continents.value?.clientWidth);
    
    if (continents.value) {
        continents.value.style.border = '2px solid red';
    }
});
</script>

<template>
    <div ref="continents"></div>
</template>

<style scoped>
</style>