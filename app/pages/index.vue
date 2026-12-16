<script setup lang="ts">
import ComoTrabajamos from "~/components/home/ComoTrabajamos.vue";
import Hero from "~/components/home/Hero.vue";
import NuestroTrabajo from "~/components/home/NuestroTrabajo.vue";
import QueHacemos from "~/components/home/QueHacemos.vue";
import Conocenos from "~/components/home/Conocenos.vue";
import HeaderComp from "~/components/layout/HeaderComp.vue";
</script>
<template>
  <main class="relative">
    <div class="degrade-blanco-naranja absolute inset-x-0 top-0 h-[1000px] md:h-[1800px] -z-10" />
    <HeaderComp class="sticky top-0 z-50 !mt-0" />

    <Hero />
    <QueHacemos />
    <NuestroTrabajo />
    <ComoTrabajamos />
    <Conocenos />
  </main>
</template>
