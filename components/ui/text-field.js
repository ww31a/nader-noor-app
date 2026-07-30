import {cn} from '@/lib/utils'

export function TextField({className, error, id, label, name, type = 'text', ...props}) {
  const inputId = id || name

  return (
    <div className={cn('w-full', className)}>
      {label ? (
        <label className="mb-2 block text-sm font-bold text-foreground" htmlFor={inputId}>
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        name={name}
        type={type}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${inputId}-error` : undefined}
        className="min-h-16 w-full rounded-full border-2 border-white/75 bg-transparent px-8 text-2xl text-white transition placeholder:text-white/25 focus:border-white focus:bg-white/5 outline-none focus:ring-1 focus:ring-[var(--color-accent)] focus:ring-offset-2 focus:ring-offset-transparent disabled:cursor-not-allowed disabled:opacity-60"
        {...props}
      />
      {error ? (
        <p className="mt-2 text-sm font-medium text-red-300" id={`${inputId}-error`}>
          {error}
        </p>
      ) : null}
    </div>
  )
}
