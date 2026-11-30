<script setup lang="ts">
import HeroGabotto from "~/components/gabotto/HeroGabotto.vue";
import CarruselGabotto from "~/components/gabotto/CarruselGabotto.vue";
import ImgGabottoMobile from "~/components/gabotto/ImgGabottoMobile.vue";
import ResultadoGabotto from "~/components/gabotto/ResultadoGabotto.vue";
import HeaderComp from "~/components/layout/HeaderComp.vue";
import FooterComp from "~/components/layout/FooterComp.vue";
definePageMeta({
  layout: false
})

</script>

<template>
  <div class=" bg-[#32CD32]">
    <HeaderComp class="!mt-0" />
    <HeroGabotto />
    <CarruselGabotto />
    <ImgGabottoMobile />
    <ResultadoGabotto />
    <FooterComp />
    
  </div>
</template>
