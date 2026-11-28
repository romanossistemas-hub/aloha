/**
 * Fundo do hero: horizonte de praia em Ipanema, em camadas SVG leves.
 */
export default function NatureBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-gradient-to-b from-mata-950 via-mata-900 to-mata-800" />

      <div className="absolute left-1/2 top-[22%] h-[36rem] w-[36rem] -translate-x-1/2 animate-slow-breath rounded-full bg-areia-200/10 blur-[120px]" />
      <div className="absolute -right-24 bottom-24 h-[28rem] w-[28rem] rounded-full bg-agua-400/10 blur-[110px]" />

      <svg
        className="absolute inset-x-0 bottom-0 h-[58%] w-full"
        viewBox="0 0 1440 520"
        preserveAspectRatio="xMidYMax slice"
        fill="none"
      >
        <path
          d="M0 520V268c180-28 360-48 540-28 180 20 360 18 540-8 120-18 240-8 360 18v270z"
          fill="#050D0A"
          opacity="0.45"
        />
        <path
          d="M0 520v-168c160-22 320-8 480 6 200 18 400-10 600-4 120 4 240 22 360 10v156z"
          fill="#0A1410"
          opacity="0.7"
        />
        <path
          d="M0 520v-72c180-16 360 8 540 4 180-4 360-18 540-8 120 6 240 4 360-10v86z"
          fill="#050D0A"
        />
      </svg>

      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-mata-950 to-transparent" />
    </div>
  );
}
