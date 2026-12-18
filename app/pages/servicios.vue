<script setup lang="ts">
import HeroServicios from '~/components/servicios/HeroServicios.vue'
import HeaderComp from '~/components/layout/HeaderComp.vue'
import NuetrosServicios from '~/components/servicios/NuetrosServicios.vue'
import BeneficioServicios from '~/components/servicios/BeneficioServicios.vue'
</script>
<template>
    <main class="bg-unique-naranja"> 
        <HeaderComp />
        <HeroServicios />
        <NuetrosServicios />
        <BeneficioServicios />
    </main>
</template>