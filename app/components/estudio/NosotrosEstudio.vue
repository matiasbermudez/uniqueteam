<script setup lang="ts">
import { NosotrosLinkedIn } from '~/assets/constants'
import CardNosotrosEstudio from './CardNosotrosEstudio.vue'

</script>
<template>
    <article class="w-full bg-unique-blanco text-unique-negro px-[var(--padding-x)] pt-[5.5rem] rounded-b-[2rem] lg:rounded-b-[6rem] lg:pt-[14.375rem] lg:px-0 ">
        <h2 class="text-[1.4rem] text-unique-negro font-extrabold leading-[1.2]  pb-[2.5rem] lg:text-[2.8rem] lg:text-center  lg:px-[var(--padding-x-desktop)] lg:pb-0  ">
            Detrás de cada solución, hay personas que la hacen posible.
        </h2>
       
            <article class="text-unique-negro lg:flex lg:justify-between lg:border-t-3  lg:mx-[var(--padding-x-desktop)] lg:mt-[3.75rem]  lg:pb-[4rem]  ">
              <div class="text-[1rem] pt-[1.438rem] flex flex-col items-start font-extrabold border-t-3 leading-[1] lg:border-none lg:pt-[3.125rem] lg:flex-row lg:gap-1">
                <h2 >POR QUÉ</h2>
                <h2>UNIQUETEAM</h2>
              </div>
              <div class="text-[1rem] leading-[1.25] font-medium  flex flex-col gap-[2rem] pt-[1.438rem]   lg:pt-[3.125rem] lg:text-[1.25rem] lg:gap-[4rem] lg:max-w-[65rem] lg:leading-[1.5] ">
                <p >
                 UniqueTeam está integrado por profesionales de distintas disciplinas que trabajan de manera coordinada en cada proyecto. 
                 Desde el diseño de experiencias e interfaces hasta la 
                 programación y el desarrollo de funcionalidades, cada especialidad aporta una perspectiva diferente para construir soluciones digitales completas.
                </p>
                
              </div>
              
            </article>
            
        <article class="flex flex-col gap-[2rem] pt-[2rem] pb-[7.5rem] lg:px-[var(--padding-x-desktop)] lg:pb-[17.75rem]">
            <CardNosotrosEstudio
              v-for="(miembro, index) in NosotrosLinkedIn"
              :key="index"
              :nombre="miembro.nombre"
              :descripcion="miembro.descripcion"
              :linkedin="miembro.linkedin"
              :reverse="index % 2 !== 0"
            />
        </article>
    </article>
</template>