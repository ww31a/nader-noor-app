import Link from 'next/link'
import {cn} from '@/lib/utils'

const variants = {
  primary:
    'bg-white text-black hover:bg-[var(--color-accent)] hover:text-white! active:bg-[var(--color-accent)] active:text-white! focus-visible:outline-white',
  secondary:
    'bg-black text-white! hover:bg-[var(--color-accent)] hover:text-white! active:bg-[var(--color-accent)] active:text-white! focus-visible:outline-black',
  accent:
    'bg-[var(--color-accent)] text-white hover:bg-[var(--color-accent)] active:bg-[var(--color-accent)] focus-visible:outline-[var(--color-accent)]',
  outline:
    'border border-white/70 bg-transparent text-white hover:bg-[var(--color-accent)] hover:text-white! active:bg-[var(--color-accent)] active:text-white! focus-visible:outline-white',
  outlineblack:
    'border border-black/70 bg-transparent text-black hover:bg-[var(--color-accent)] hover:text-white! active:bg-[var(--color-accent)] active:text-white! focus-visible:outline-black',
  muted:
    'bg-[#e7e7e7] text-black hover:bg-[var(--color-accent)] hover:text-white! active:bg-[var(--color-accent)] active:text-white! focus-visible:outline-black',
  ghost:
    'bg-transparent text-white hover:bg-[var(--color-accent)] active:bg-[var(--color-accent)] focus-visible:outline-white',
  outlineInvert:
    'border border-white/70 bg-transparent text-white hover:bg-white hover:text-black active:bg-white active:text-black focus-visible:outline-white',
  outlineInvertBlack:
    'border border-black/70 bg-transparent text-black hover:bg-black hover:text-white active:bg-black active:text-white focus-visible:outline-black',
}

const sizes = {
  sm: 'min-h-10 px-5 text-sm',
  md: 'min-h-12 px-7 text-base',
  lg: 'min-h-14 px-9 text-lg',
  icon: 'size-11 p-0',
}

export function Button({
  asChild = false,
  children,
  className,
  href,
  isLoading = false,
  size = 'md',
  variant = 'primary',
  ...props
}) {
  const classNames = cn(
    'inline-flex shrink-0 items-center justify-center rounded-full font-bold leading-none transition duration-200 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-55',
    'w-full text-center justify-center sm:w-auto cursor-pointer',
    variants[variant],
    sizes[size],
    className
  )

  const content = (
    <>
      {isLoading ? (
        <span
          aria-hidden="true"
          className="me-2 size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      ) : null}
      <span>{children}</span>
    </>
  )

  if (href) {
    return (
      <Link className={classNames} href={href} {...props}>
        {content}
      </Link>
    )
  }

  const Comp = asChild ? 'span' : 'button'

  return (
    <Comp className={classNames} disabled={isLoading || props.disabled} {...props}>
      {content}
    </Comp>
  )
}
