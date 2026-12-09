
<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useP5 } from '../composables/useP5';
import p5 from 'p5';

const incrementum = ref<number>(6);

const { continents } = useP5((p: p5) => {

    let positionX: number;
    let prevIncrementum = 6

    p.setup = () => {
        positionX = 400;
        p.createCanvas(800, 600);
    };

    p.draw = () => {
        p.background(255);

        p.fill(200, 0, 80);
        p.noStroke();
        p.circle(positionX, 300, 150);

        positionX += incrementum.value;

        if (positionX > p.width) {
            positionX = -75;
        }
    };

    // Detectar clics en el canvas
    p.mousePressed = () => {
        if (p.mouseX < 0 || p.mouseX > 800 || p.mouseY < 0 || p.mouseY > 600) return;

       if (incrementum.value === 0) {
            incrementum.value = prevIncrementum;
             } else {
            prevIncrementum = incrementum.value;
            incrementum.value = 0;
        }
    };

});

onMounted(() => {
    console.log(continents.value?.clientWidth);

    if (continents.value) {
        continents.value.style.boxShadow = '2px 2px 10px rgba(0, 0, 0, 0.15)';
    }
});
</script>

<template>
    <div class="flex justify-center mt-6">
        <div ref="continents" class="w-fit"></div>
    </div>

    <div class="flex justify-center mt-6 items-center gap-4">
        <label class="text-lg">
            Velocidad: {{ incrementum }}
        </label>

        <input
            type="range"
            min="0"
            max="20"
            v-model.number="incrementum"
            class="w-72"
        />
    </div>
</template>

<style scoped>
</style>
