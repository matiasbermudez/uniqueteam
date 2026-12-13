<script setup lang="ts">
import HeroEstudio from '~/components/estudio/HeroEstudio.vue'
import HeaderComp from '~/components/layout/HeaderComp.vue'
import FilosofiaEstudio from '~/components/estudio/FilosofiaEstudio.vue'
import QueHacemosEstudio from '~/components/estudio/QueHacemosEstudio.vue'
import ConclusionEstudio from '~/components/estudio/ResultadoEstudio.vue'
import NosotrosEstudio from '~/components/estudio/NosotrosEstudio.vue'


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
    </div>
    
  </div>
</template>
