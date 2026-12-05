<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps<{
  nombre: string;
  descripcion: string;
  linkedin: string;
}>();

const soloNombre = computed(() => {
  const primera = props.nombre?.trim().split(/\s+/)[0] ?? ''
  return primera.toLowerCase()
})

</script>

<template>
  <article
    class="w-full bg-unique-blanco text-unique-negro px-[var(--padding-x)]  py-[3.313rem] border-t-3"
  >

    <NuxtImg :src="`/${soloNombre}.webp`" :alt="`Imagen de ${props.nombre}`" class="w-full min-h-[22.5rem] rounded-2xl" />

    <div class="pt-[1.438rem] text-start px-[var(--padding-x)] ">
      <h2 class="text-[1rem] font-extrabold">{{ props.nombre }}</h2>
      <p class="text-[1rem] text-[#64676D] pb-[1.25rem] font-medium">{{ props.descripcion }}</p>
      <a
        :href="`https://www.linkedin.com/in/${props.linkedin}`"
        target="_blank"
        rel="noopener noreferrer"
        class="text-[0.875rem] font-bold"
        >LinkedIn ↗</a
      >
    </div>
  </article>
</template>
