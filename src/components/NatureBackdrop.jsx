/**
 * Fundo do hero desenhado em SVG: silhueta de morro e camadas de mata.
 * Enquanto o ensaio fotografico nao existe, isso sustenta a primeira tela
 * sem banco de imagens e sem peso de download.
 */
export default function NatureBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-gradient-to-b from-mata-950 via-mata-900 to-mata-800" />

      {/* Luz difusa de fim de tarde, respirando devagar */}
      <div className="absolute left-1/2 top-[18%] h-[46rem] w-[46rem] -translate-x-1/2 animate-slow-breath rounded-full bg-madeira-300/12 blur-[120px]" />
      <div className="absolute -left-32 bottom-0 h-[30rem] w-[30rem] rounded-full bg-agua-600/12 blur-[110px]" />

      <svg
        className="absolute inset-x-0 bottom-0 h-[62%] w-full"
        viewBox="0 0 1440 520"
        preserveAspectRatio="xMidYMax slice"
        fill="none"
      >
        {/* Pedra da Gavea: monolito de topo achatado ao fundo */}
        <path
          d="M0 520V424c118-22 214-46 312-88 78-34 140-92 236-120l332-18c96 18 172 66 262 108 84 40 176 62 298 78v136z"
          fill="#050D0A"
          opacity="0.5"
        />
        {/* Encosta intermediaria */}
        <path
          d="M0 520v-76c150-30 268-6 410-26 138-20 238-58 378-48 138 10 240 52 378 58 116 4 200-10 274-22v114z"
          fill="#0A1410"
          opacity="0.7"
        />
        {/* Copa mais proxima */}
        <path
          d="M0 520v-40c136-18 254 4 396-4 136-8 236-28 376-20 138 8 246 30 386 26 118-4 200-16 282-22v60z"
          fill="#050D0A"
        />
      </svg>

      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-mata-950 to-transparent" />
    </div>
  );
}
