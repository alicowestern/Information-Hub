
const Badge = ({ variant = 'default', children, className = '' }) => {
    const variants = {
        default: 'bg-gray-100 text-gray-700',
        primary: 'bg-primary/10 text-primary',
        secondary: 'bg-secondary/10 text-secondary',
        accent: 'bg-accent/10 text-accent',
        success: 'bg-emerald-50 text-emerald-700',
        warning: 'bg-amber-50 text-amber-700',
        // Specific semantic variants
        free: 'bg-emerald-50 text-emerald-700',
        paid: 'bg-secondary/10 text-secondary',
        beginner: 'bg-accent/10 text-accent',
        advanced: 'bg-primary/10 text-primary',
    }

    return (
        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-mono font-semibold uppercase tracking-wider ${variants[variant] || variants.default} ${className}`}>
            {children}
        </span>
    )
}

export default Badge
