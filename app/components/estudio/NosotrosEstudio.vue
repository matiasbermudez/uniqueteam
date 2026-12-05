<script setup lang="ts">
import { NosotrosLinkedIn } from '~/assets/constants'
import CardNosotrosEstudio from './CardNosotrosEstudio.vue'

</script>
<template>
    <article class="w-full bg-unique-blanco text-unique-negro px-[var(--padding-x)] rounded-b-[2rem] ">
        <h2 class="text-[1.4rem] text-unique-negro font-extrabold leading-[1.2] pt-[5.5rem] pb-[2.5rem] ">
            No se trata solamente de crear una web. Se trata de construir una solución.
        </h2>
        <article>
              <div class="text-[1rem] text-unique-negro flex flex-col items-start font-extrabold border-t-3 leading-[1]">
                <h2 class="pt-[1.438rem]">POR QUÉ</h2>
                <h2>UNIQUETEAM</h2>
              </div>
              <div class="text-[1rem] leading-[1.25] font-medium text-unique-negro flex flex-col gap-[2rem] pt-[1.438rem] pb-[7.5rem]">
                <p >
                 UniqueTeam está integrado por profesionales de distintas disciplinas que trabajan de manera coordinada en cada proyecto.
                  Desde el diseño de experiencias e interfaces hasta la programación y el desarrollo de funcionalidades, 
                 cada especialidad aporta una perspectiva diferente para construir soluciones digitales completas.
                </p>
              </div>
        </article>   
        <article>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-[2rem] pt-[2rem] pb-[7.5rem]">
            <CardNosotrosEstudio
              v-for="(miembro, index) in NosotrosLinkedIn"
              :key="index"
              :nombre="miembro.nombre"
              :descripcion="miembro.descripcion"
              :linkedin="miembro.linkedin"
            />
          </div>
        </article>
    </article>
</template>