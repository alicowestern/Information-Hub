
const Badge = ({ variant = 'default', children, className = '' }) => {
    const variants = {
        default: 'bg-gray-100 text-gray-800',
        primary: 'bg-primary-50 text-primary-700 ring-1 ring-inset ring-primary-700/10',
        success: 'bg-success-50 text-success-700 ring-1 ring-inset ring-success-600/20',
        warning: 'bg-warning-50 text-warning-700 ring-1 ring-inset ring-warning-600/20',
        featured: 'bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-600/20',
    }

    return (
        <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${variants[variant]} ${className}`}>
            {children}
        </span>
    )
}

export default Badge
