export default function UsageBanner({ usage }) {
  if (!usage) return null

  const { remaining, resetTime } = usage
  const isLow = remaining <= 1
  
  const formatResetTime = (timestamp) => {
    if (!timestamp) return ''
    const date = new Date(timestamp)
    const now = new Date()
    const diffMs = date - now
    const diffHours = Math.ceil(diffMs / (1000 * 60 * 60))
    
    if (diffHours <= 1) return 'resets in < 1 hour'
    return `resets in ${diffHours}h`
  }

  return (
    <div className={`usage-badge ${isLow ? 'usage-badge-warning' : 'usage-badge-success'}`}>
      <span className="text-xs font-medium">
        {remaining === 0 ? (
          'No uses left'
        ) : (
          `${remaining}/3 free`
        )}
      </span>
      {resetTime && remaining === 0 && (
        <span className="text-xs ml-1 opacity-75">
          • {formatResetTime(resetTime)}
        </span>
      )}
    </div>
  )
}
