import { notFound } from 'next/navigation'

/** Any address the site does not know ends at the Order's own not-found page. */
export default function UnknownPath() {
  notFound()
}
