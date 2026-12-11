import { Meteors } from '@/components/ui/meteors'
import { branches, games, pokemonCount, yearSpan } from '@/data/games'

const stats = [
  { label: 'Titles', value: String(games.length).padStart(2, '0') },
  { label: 'Branches', value: String(branches.length).padStart(2, '0') },
  { label: 'Pokémon', value: String(pokemonCount).padStart(2, '0') },
  { label: 'Years', value: `${yearSpan[0]} to ${yearSpan[1]}` },
]

export function Hero() {
  return (
    <header className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 z-0">
        <Meteors
          number={12}
          color="#f6c76a"
          trailColor="rgba(246, 199, 106, 0.4)"
          tailLength={70}
          angle={215}
          minDelay={1}
          maxDelay={6}
          minDuration={5}
          maxDuration={12}
          className="opacity-60"
        />
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[420px] bg-[radial-gradient(60%_100%_at_20%_0%,rgba(246,199,106,0.13),transparent_70%),radial-gradient(50%_90%_at_82%_0%,rgba(130,140,255,0.1),transparent_70%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-32 bg-gradient-to-b from-transparent to-[#070a12]" />

      <div className="relative z-10 mx-auto max-w-[1280px] px-6 pb-14 pt-7">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="grid size-7 place-items-center rounded-full border border-[var(--gold-line)] bg-[rgba(246,199,106,0.1)]">
              <span className="size-1.5 rounded-full bg-[var(--gold)] shadow-[0_0_10px_var(--gold)]" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-foreground/80">
              PKMN / Archive
            </span>
          </div>
          <p className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground sm:block">
            Fan catalogue · No download links
          </p>
        </div>

        <div className="mt-14 sm:mt-20">
          <p className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-[var(--gold-line)]" />
            Switch &amp; Switch 2 library
          </p>

          <h1 className="mt-5 max-w-4xl font-serif text-[clamp(2.9rem,7.4vw,5.6rem)] leading-[0.92] tracking-[-0.02em] text-balance">
            Pokémon <span className="display-gold italic">Catalogue</span>
          </h1>

          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted-foreground sm:text-base">
            Ten titles, two ways to read them. Search the shelf like a library, or follow the
            story tree from the golden spine out to every branch.
          </p>

          <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-5 sm:flex sm:flex-wrap sm:items-end sm:gap-x-10">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="label">{stat.label}</dt>
                <dd className="mt-1 font-mono text-xl text-foreground/90 sm:text-2xl">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </header>
  )
}
