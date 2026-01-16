"use client";

import Image from "next/image";
import { FaCalendarAlt } from "react-icons/fa";
import { FaArrowDown } from "react-icons/fa6";

export default function Hero() {
  // Active l'overlay de debug pour comparer a la maquette
  const SHOW_OVERLAY = false;

  return (
    <section className="relative overflow-hidden bg-[#1A1A1A]">
      {/* Overlay de debug (desktop uniquement) */}
      {SHOW_OVERLAY && (
        <div className="pointer-events-none fixed left-0 top-0 z-[9999] hidden md:block opacity-40">
          <img src="/assets/1_Maquette.png" alt="overlay" width={1512} height={604} />
        </div>
      )}

      {/* Zone centrale du hero */}
      <div
        className="mx-auto flex min-h-[calc(100dvh-80px)] max-w-[1152px] flex-col justify-center
                   gap-[56px] px-[16px] py-[48px]
                   sm:px-[24px] md:py-[75px] -md:px-[50px]
                   md:-translate-y-[34px] md:translate-x-[5px]"
      >
        <div className="flex flex-col items-center gap-[24px] text-center">
          {/* Badge logo + accroche */}
          <div className="mb-[16px] inline-block w-full sm:w-auto">
            <div
              className="relative flex items-center gap-[12px] overflow-hidden rounded-full
                         border border-[#1C1C1C]/20 bg-[#FFFFFF]
                         px-[12px] py-[8px]
                         shadow-[0_18px_48px_rgba(0,0,0,0.32),0_0_20px_rgba(113,221,174,0.4),0_0_40px_rgba(113,221,174,0.2)]
                         sm:gap-[20px] sm:overflow-visible sm:px-[32px] sm:py-[16px]
                         md:px-[30px] md:py-[16px]"
            >
              <Image
                src="/assets/2_Logo_Bulle.png"
                alt="Logo"
                width={56}
                height={56}
                className="h-[32px] w-[32px] flex-shrink-0 sm:h-[48px] sm:w-[48px] md:h-[44px] md:w-[44px]"
                priority
              />

              <p
                className="font-extrabold uppercase text-[#1C1C1C] tracking-[-0.03em]
                           whitespace-normal sm:whitespace-nowrap
                           text-[14px] sm:text-[18px] md:text-[20px] lg:text-[24px] xl:text-[20px]"
              >
                Créer un site web{" "}
                <span className="underline decoration-[3px] underline-offset-[4px] decoration-[#1C1C1C]">
                  vraiment
                </span>{" "}
                unique
              </p>
            </div>
          </div>

          {/* Titre principal */}
          <h1
            className="mx-auto max-w-[590px] break-words text-center font-semibold
                       tracking-[-0.059em] text-white leading-[1]
                       text-[30px] sm:text-[36px] md:text-[45px] lg:text-[60px] xl:text-[45px]
                       md:-translate-y-[10px]"
          >
            Votre <span className="text-[#71DDAE]">site</span> doit{" "}
            <span className="text-[#71DDAE]">donner envie</span> de{" "}
            <span className="text-[#71DDAE]">rester</span>, pas de{" "}
            <span className="line-through decoration-[#1C1C1C]">
              <span className="text-[#71DDAE]">revenir</span>{" "}
              <span className="text-white">en</span>{" "}
              <span className="text-[#71DDAE]">arrière</span>
            </span>
            .
          </h1>

          {/* Texte descriptif */}
          <p
            className="max-w-[620px] font-medium text-white/80 tracking-[-0.020em]
                       text-[14px] leading-[21px]
                       sm:max-w-[720px] sm:text-[17px] sm:leading-[28px]
                       md:text-[18px] md:leading-[29px]
                       xl:text-[15.5px] xl:leading-[22px]
                       md:-translate-y-[17px]
                       tracking-[-0.018em]"
          >
            Design moderne,
            <br className="sm:hidden" /> SEO solide, Suivi complet :
            <br />
            on construit un site qui retient vos visiteurs et vous apporte des résultats.
          </p>

          {/* Zone des appels a l'action */}
          <div
            className="mt-[32px] flex w-full flex-col items-center gap-[16px]
                       sm:w-auto sm:flex-row sm:items-start
                       md:-translate-y-[33px] md:-translate-x-[49px]
                       md:px-[40px] md:py-[4px]"
          >
            <div className="relative w-full sm:w-auto sm:inline-flex">
              {/* Bouton principal */}
              <button
                type="button"
                className="inline-flex w-full items-center justify-center gap-[12px] whitespace-nowrap
                           rounded-[12px] bg-gradient-to-r from-[#71DDAE] to-[#2A9D7A]
                           h-[52px] px-[22px] text-[16px]
                           font-extrabold tracking-[0.02em] text-[#1C1C1C]
                           shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95
                           sm:w-auto sm:h-[56px] sm:px-[28px] sm:text-[18px]
                           md:h-[55px] md:px-[21px] md:text-[17px]
                           md:mt-[-5px] md:ml-[100px]"
                onClick={() => {
                  // action interne
                }}
              >
                <FaCalendarAlt className="text-[18px] md:text-[16px]" />
                Prendre RDV
              </button>

              {/* Sticker decoratif */}
              <div className="pointer-events-none absolute hidden md:block left-[64px] top-[33px]">
                <Image
                  src="/assets/3_Un_Ptit_Click.png"
                  alt="Un ptit click ?"
                  width={160}
                  height={170}
                  className="w-[139px] h-auto"
                  priority
                />
              </div>
            </div>

            {/* Bouton secondaire vers le portfolio */}
            <a
              href="#portfolio"
              className="inline-flex w-full items-center justify-center gap-[12px]
                         rounded-[12px] border border-[#71DDAE]
                         bg-[#1C1C1C]/50 backdrop-blur
                         h-[52px] px-[22px] text-[16px]
                         font-extrabold tracking-[-0.02em] text-[#71DDAE]
                         transition-all duration-200 hover:bg-[#1C1C1C]/70
                         sm:w-auto sm:h-[56px] sm:px-[28px] sm:text-[18px]
                         md:h-[52px] md:px-[17px] md:text-[14px]
                         md:translate-x-[-4px] md:-translate-y-[5px]"
            >
              Découvrir nos projets
              <FaArrowDown className="text-[20px] md:text-[16px]" />
            </a>
          </div>
        </div>
      </div>

      {/* Lueurs de fond pour l'ambiance */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[color:rgba(113,221,174,0.25)] blur-[120px] sm:h-[400px] sm:w-[400px] sm:blur-[160px] md:h-[520px] md:w-[520px] md:blur-[220px]" />
        <div className="absolute left-1/4 top-1/4 h-[200px] w-[200px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[color:rgba(255,255,255,0.18)] blur-[100px] sm:h-[280px] sm:w-[280px] sm:blur-[140px] md:h-[360px] md:w-[360px] md:blur-[200px]" />
      </div>
    </section>
  );
}
