import Link from 'next/link'
import { Button } from '../ui/button'
import { cn } from '@/lib/utils'

export interface CtaProps {
  ctaEnabled?: boolean
  text: string
  link?: string
  size?: any['size']
}

export function Cta({
  cta,
  invert = false,
}: {
  cta: CtaProps
  invert?: boolean
}) {
  if (!cta.ctaEnabled) return null

  const buttonClass = cn(
    invert &&
      'bg-white text-black hover:bg-white/90 dark:bg-white dark:text-black dark:hover:bg-white/90',
  )

  if (cta.link) {
    return (
      <Button asChild size={cta.size ?? 'default'} className={buttonClass}>
        <Link href={cta.link}>{cta.text}</Link>
      </Button>
    )
  }

  return (
    <Button size={cta.size ?? 'default'} className={buttonClass}>
      {cta.text}
    </Button>
  )
}