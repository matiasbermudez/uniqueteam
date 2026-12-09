<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps<{
  nombre: string;
  descripcion: string;
  linkedin: string;
  reverse?: boolean
}>();

const soloNombre = computed(() => {
  const primera = props.nombre?.trim().split(/\s+/)[0] ?? ''
  return primera.toLowerCase()
})

</script>

<template>
  <article
    class="w-full bg-unique-blanco text-unique-negro   py-[3.313rem] border-t-3 lg:border-none min-h-[22.5rem] md:max-w-[50rem] lg:flex lg:gap-[1.875rem] lg:items-end"
     :class="reverse ? 'self-end flex-row-reverse  ' : 'self-start'"
  >

    <NuxtImg :src="`/${soloNombre}.webp`" :alt="`Imagen de ${props.nombre}`" class="w-full  rounded-2xl " />

    <div class="pt-[1.438rem] text-start ">
      <h2 class="text-[1rem] font-extrabold"
          :class="reverse ? 'ls:text-right' : 'text-left'">{{ props.nombre }}</h2>
      <p class="text-[1rem] text-[#64676D] pb-[1.25rem] font-medium"
          :class="reverse ? 'ls:text-right' : 'text-left'"
      >{{ props.descripcion }}</p>
      <a
        :href="`https://www.linkedin.com/in/${props.linkedin}`"
        target="_blank"
        rel="noopener noreferrer"
        class="text-[0.875rem] font-bold"
        :class="reverse ? 'ls:text-right' : 'text-left'"
        >LinkedIn ↗</a
      >
    </div>
  </article>
</template>
