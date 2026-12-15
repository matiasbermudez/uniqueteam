<script setup lang="ts">
import ComoTrabajamos from "~/components/home/ComoTrabajamos.vue";
import Hero from "~/components/home/Hero.vue";
import NuestroTrabajo from "~/components/home/NuestroTrabajo.vue";
import QueHacemos from "~/components/home/QueHacemos.vue";
import Conocenos from "~/components/home/Conocenos.vue";
import HeaderComp from "~/components/layout/HeaderComp.vue";
</script>
<template>
  <main class="  ">
    <div class="degrade-blanco-naranja rounded-b-[2rem] lg:rounded-b-[4rem] ">
      <HeaderComp class="!mt-0" />
      <Hero />
    </div>
    <QueHacemos />
    <NuestroTrabajo />
    <ComoTrabajamos />
    <Conocenos />
    
  </main>
</template>
