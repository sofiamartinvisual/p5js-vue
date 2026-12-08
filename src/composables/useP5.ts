import p5 from "p5"
import { onMounted, onUnmounted, ref } from "vue"

export const useP5 = (sketchFn: (p: p5) => void) => {

    const continents = ref<HTMLDivElement | null >()

    let instans: p5 | null = null

    onMounted(() => {
        if (continents.value) {
            instans = new p5(sketchFn, continents.value)
        }
    })

    onUnmounted(() => {
        instans?.remove()
    })

    return {
      continents  
    }
}