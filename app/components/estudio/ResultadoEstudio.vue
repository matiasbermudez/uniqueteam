<script setup lang="ts"></script>

<template>
  <article
    class="bg-unique-naranja text-unique-blanco px-[var(--padding-x)] pt-[3.813rem] block lg:hidden"
  >
    <div
      class="text-[1rem] flex flex-col items-start font-extrabold leading-[1]"
    >
      <h2>MAS DE</h2>
      <h2>UNIQUETEAM</h2>
    </div>
    <div
      class="text-[1rem] leading-[1.3] font-medium flex flex-col gap-[2rem] pt-[1.438rem] pb-[7.5rem]"
    >
      <p>
        UniqueTeam está integrado por profesionales de distintas disciplinas que
        trabajan de manera coordinada en cada proyecto. Desde el diseño de
        experiencias e interfaces hasta la programación y el desarrollo de
        funcionalidades, cada especialidad aporta una perspectiva diferente para
        construir soluciones digitales completas.
      </p>
    </div>
  </article>

 <!--DESKTOP-->
  <article class="hidden lg:block pb-[6.375rem]">
    <article
      class="text-unique-blanco lg:flex lg:justify-between lg:mx-[var(--padding-x-desktop)] lg:pt-[6.5rem]"
    >
      <div class="w-[16rem]">
        <div
          class="flex justify-between items-center font-bold pb-2 pt-[8.5rem] cursor-pointer"
        >
          <a
            href="https://www.joaquingabotto.com"
            target="_blank"
            rel="noopener noreferrer"
            class="text-[1.75rem] leading-none"
          >
            Ver web
          </a>

          <a
            href="https://www.joaquingabotto.com"
            target="_blank"
            rel="noopener noreferrer"
            class="text-[1.75rem] leading-none"
          >
            <svg class="w-14 h-5" viewBox="0 0 56 20" fill="none">
              <path
                d="M1 10H53M45 3L53 10L45 17"
                stroke="white"
                stroke-width="2.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </a>
        </div>

        <div class="h-[2px] w-full bg-white"></div>
      </div>
      <div
        class="text-[1.25rem] leading-[1.25] font-medium flex flex-col gap-[2rem] pt-[1.438rem] lg:pt-[3.125rem] lg:text-[1.25rem] lg:gap-[4rem] lg:max-w-[65rem] lg:leading-[1.5]"
      >
        <h2>RESULTADO</h2>
        <p>
          Joaquín Gabotto buscaba renovar su identidad digital y construir una
          presencia online que estuviera a la altura de su desarrollo
          profesional como preparador físico deportivo. Su antigua presentación
          necesitaba evolucionar hacia una propuesta más completa, capaz de
          transmitir su identidad, experiencia y metodología de trabajo, además
          de comunicar sus servicios de una manera clara y diferenciada. El
          objetivo no era simplemente contar con un sitio web, sino crear un
          espacio propio donde pudiera mostrar su trayectoria, presentar sus
          propuestas de entrenamiento y compartir conocimientos con deportistas
          y personas interesadas en la preparación física.
        </p>
      </div>
    </article>
  </article>
</template>
