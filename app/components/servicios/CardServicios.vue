<script setup lang="ts">

defineProps<{
  titulo: string
  descripcion: string
  imagen: string
  items: string[]
}>()
</script>

<template>
  <article class="flex w-full gap-[2.813rem]">
     <NuxtImg :src="`/servicios/${imagen}`" alt="Descripción de la imagen" class="w-[21.875rem] min-h-[21.875rem]" />
     <div class="flex flex-col gap-[2.5rem] text-unique-negro items-start">
       <h3 class=" font-extrabold uppercase leading-[1] text-[1rem]">{{ titulo }}</h3>
       <p class="font-medium text-[1.25rem] leading-[1.875rem]">{{ descripcion }}</p>
       <ul> 
        <li v-for="(item, index) in items" :key="index" class="text-[1rem] font-extrabold leading-[1.625rem]">{{ item }}</li>
       </ul>
     </div>
  </article>
</template>