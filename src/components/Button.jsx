const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  href,
  disabled = false,
  className = '',
  ...props
}) => {
  const baseStyles = 'font-semibold rounded-xl transition-all duration-300 inline-flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-secondary disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:transform-none'

  const variants = {
    primary: 'bg-primary text-white hover:bg-primary/90 active:scale-[0.98] shadow-md hover:shadow-lg transition-transform',
    secondary: 'bg-secondary text-white hover:bg-secondary/90 active:scale-[0.98] shadow-md hover:shadow-lg transition-transform',
    outline: 'border-2 border-primary text-primary hover:bg-primary/5 active:scale-[0.98] transition-colors',
    ghost: 'text-text-secondary hover:text-primary hover:bg-primary/5 transition-all',
    danger: 'bg-rose-600 text-white hover:bg-rose-700 active:scale-[0.98]'
  }

  const sizes = {
    sm: 'px-4 py-2 text-xs uppercase tracking-wider',
    md: 'px-6 py-3 text-sm font-medium',
    lg: 'px-8 py-4 text-base font-semibold'
  }

  const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...props}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={classes}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button

