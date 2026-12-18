<script setup lang="ts">
import { serviciosCards } from '~/assets/constants'
import CardServicios from '~/components/servicios/CardServicios.vue'
</script>

<template>
  <section class="flex flex-col items-center  bg-unique-blanco px-[23.125rem] rounded-[6rem] ">
    <!-- Contenido de Nuestros Servicios -->
    <h1 class="text-unique-negro text-[2.5rem] font-extrabold pt-[14.688rem] inline w-full border-b-[3px] pb-[3.75rem] mb-[3.125rem] ">Un proyecto trabajado con vos, no solo para vos.</h1>
    <div class="flex flex-col gap-[9rem] w-full pb-[9rem]">
        <CardServicios
      v-for="(servicio, index) in serviciosCards"
      :key="index"
      :titulo="servicio.titulo"
      :descripcion="servicio.descripcion"
      :imagen="servicio.imagen"
      :items="servicio.items"
    />
    </div>
    
  </section>
</template>