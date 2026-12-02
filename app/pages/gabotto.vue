<script setup lang="ts">
import HeroGabotto from "~/components/gabotto/HeroGabotto.vue";
import CarruselGabotto from "~/components/gabotto/CarruselGabotto.vue";
import ImgGabottoMobile from "~/components/gabotto/ImgGabottoMobile.vue";
import ResultadoGabotto from "~/components/gabotto/ResultadoGabotto.vue";
import HeaderComp from "~/components/layout/HeaderComp.vue";
import FooterComp from "~/components/layout/FooterComp.vue";
import GridGabotto from "~/components/gabotto/GridGabotto.vue";
definePageMeta({
  layout: false,
});
</script>

<template>
  <div class="bg-unique-negro lg:bg-unique-blanco">
    <div class="bg-[#32CD32] rounded-b-[2rem] lg:rounded-b-[4rem] ">
      <HeaderComp class="!mt-0" />
      <HeroGabotto />
    </div>
    <GridGabotto />
    <CarruselGabotto />
    <ImgGabottoMobile />
    <ResultadoGabotto />
    <FooterComp />
  </div>
</template>
