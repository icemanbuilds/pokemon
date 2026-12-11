export type WorldPhase = 'dawn' | 'day' | 'dusk'

const phases: WorldPhase[] = ['dawn', 'day', 'dusk']
const base = import.meta.env.BASE_URL

/** The painted world behind the page. Each time of day is its own layer so they cross-fade. */
export function WorldBackdrop({ phase }: { phase: WorldPhase }) {
  return (
    <div className="world" aria-hidden="true">
      {phases.map((item) => (
        <img
          key={item}
          src={`${base}art/world-${item}.webp`}
          alt=""
          width={1024}
          height={1024}
          decoding="async"
          fetchPriority={item === 'dawn' ? 'high' : 'low'}
          className="world-layer"
          data-active={item === phase}
        />
      ))}
      <div className="world-shade" />
    </div>
  )
}
