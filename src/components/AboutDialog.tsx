import { Dialog } from '@base-ui/react/dialog'
import { X } from 'lucide-react'

import { branches, pokemonCount, yearSpan } from '@/data/games'

export function AboutDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <Dialog.Portal>
        <Dialog.Backdrop className="panel-backdrop" />
        <Dialog.Popup className="panel panel-small">
          <div className="panel-scroll">
            <Dialog.Close className="panel-close" aria-label="Close">
              <X className="size-4" />
            </Dialog.Close>
            <div className="panel-body">
              <Dialog.Title className="panel-title">About this guide</Dialog.Title>
              <Dialog.Description className="panel-story">
                An unofficial fan chart of {pokemonCount} Pokémon games from {yearSpan[0]} to {yearSpan[1]}, plus one
                stray, across {branches.length} branches. The gold line is the main series. Every other line leaves it
                in the year it forked.
              </Dialog.Description>
              <p className="panel-story">Nothing is scraped and no downloads are hosted here.</p>
            </div>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
