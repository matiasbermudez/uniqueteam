<script setup lang="ts">
import HeroEstudio from '~/components/estudio/HeroEstudio.vue'
import HeaderComp from '~/components/layout/HeaderComp.vue'
import FilosofiaEstudio from '~/components/estudio/FilosofiaEstudio.vue'
import QueHacemosEstudio from '~/components/estudio/QueHacemosEstudio.vue'
import ConclusionEstudio from '~/components/estudio/ConclusionEstudio.vue'
import NosotrosEstudio from '~/components/estudio/NosotrosEstudio.vue'
import FooterComp from '~/components/layout/FooterComp.vue'



definePageMeta({
  layout: false,
});
</script>
<template>
  <div>
    <div class="bg-unique-naranja  ">
        <HeaderComp />

        <HeroEstudio />
        <FilosofiaEstudio />
        <QueHacemosEstudio />
        <NosotrosEstudio />
        <ConclusionEstudio />


        <FooterComp />
    </div>
    
  </div>
</template>
