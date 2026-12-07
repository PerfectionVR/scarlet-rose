import Link from 'next/link'

import { Sigil } from './Sigil'

const LINKS = [
  { href: '/#creed', label: 'Creed' },
  { href: '/#order', label: 'Order' },
  { href: '/#reach', label: 'Reach' },
  { href: '/vault', label: 'Vault' },
  { href: '/#join', label: 'Join' },
]

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav
        aria-label="Primary"
        className="glass flex w-full max-w-3xl items-center justify-between rounded-full py-2 pr-2 pl-3"
      >
        <Link href="/#top" className="flex items-center gap-2.5 rounded-full pr-2">
          <Sigil className="size-8" />
          <span className="font-display text-lg tracking-wide text-petal-50">Scarlet Rose</span>
        </Link>
        <ul className="flex items-center gap-1 text-sm">
          {LINKS.map((link) => (
            <li
              key={link.href}
              className={
                link.href === '/#join' || link.href === '/vault' ? '' : 'hidden sm:block'
              }
            >
              <Link
                href={link.href}
                className={
                  link.href === '/#join'
                    ? 'block rounded-full bg-petal-500/80 px-4 py-2 font-medium text-white transition hover:bg-petal-500'
                    : 'block rounded-full px-3.5 py-2 text-petal-100/70 transition hover:bg-white/5 hover:text-petal-50'
                }
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
