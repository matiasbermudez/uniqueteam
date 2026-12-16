<script setup lang="ts">
import HeroGabotto from "~/components/gabotto/HeroGabotto.vue";
import CarruselGabotto from "~/components/gabotto/CarruselGabotto.vue";
import ImgGabottoMobile from "~/components/gabotto/ImgGabottoMobile.vue";
import ResultadoGabotto from "~/components/gabotto/ResultadoGabotto.vue";
import HeaderComp from "~/components/layout/HeaderComp.vue";
import GridGabotto from "~/components/gabotto/GridGabotto.vue";

</script>


   <template>
  <main class="relative">
   
    <div class="sticky top-4 lg:top-0 z-50 h-0">
      <HeaderComp class="!mt-0" />
    </div>

      <HeroGabotto class="bg-[#32CD32] rounded-b-[2rem] lg:rounded-b-[4rem] pt-24"/>
    
      <GridGabotto />
    

    <CarruselGabotto />
    <ImgGabottoMobile />
    <ResultadoGabotto />
  </main>
</template>

