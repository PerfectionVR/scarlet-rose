const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")"

/** Fixed backdrop: drifting crimson light, a faint ember, and film grain. */
export function Ambient() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#2a0811_0%,#070508_60%)]" />
      <div className="absolute -top-40 left-1/2 size-[46rem] -translate-x-1/2 rounded-full bg-petal-600/25 blur-[140px] motion-safe:animate-drift" />
      <div className="absolute -bottom-56 -left-40 size-[34rem] rounded-full bg-ember/10 blur-[150px] motion-safe:animate-drift [animation-delay:-8s]" />
      <div className="absolute top-1/3 -right-48 size-[30rem] rounded-full bg-petal-500/10 blur-[130px] motion-safe:animate-drift [animation-delay:-16s]" />
      <div
        className="absolute inset-0 opacity-[0.07] mix-blend-overlay"
        style={{ backgroundImage: GRAIN }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgb(0_0_0/0.65)_100%)]" />
    </div>
  )
}
