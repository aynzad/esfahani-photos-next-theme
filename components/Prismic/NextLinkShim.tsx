import Link from 'next/link'
import type { LinkProps } from '@prismicio/react'

export const NextLinkShim: React.ElementType<LinkProps> = ({
  children,
  ...props
}) => {
  // `className` was never applied to the anchor before Next.js 13, keep it that way
  return (
    <Link {...props} className={undefined}>
      {children}
    </Link>
  )
}
