const SkeletonLoader = ({ count = 3, className = '' }) => {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 ${className}`}>
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="bg-slate-800 rounded-2xl shadow-sm border border-slate-700 p-6 animate-pulse"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="h-6 w-24 bg-slate-700 rounded-full"></div>
            <div className="h-5 w-16 bg-slate-700 rounded-full"></div>
          </div>
          <div className="h-6 w-full bg-slate-700 rounded mb-3"></div>
          <div className="h-6 w-3/4 bg-slate-700 rounded mb-4"></div>
          <div className="h-4 w-full bg-slate-700 rounded mb-2"></div>
          <div className="h-4 w-5/6 bg-slate-700 rounded mb-6"></div>
          <div className="flex items-center justify-between pt-4 border-t border-slate-700">
            <div className="h-3 w-20 bg-slate-700 rounded"></div>
            <div className="h-4 w-16 bg-slate-700 rounded"></div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default SkeletonLoader
