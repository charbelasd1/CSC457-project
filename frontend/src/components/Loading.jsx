export default function Loading({ label = 'Loading...' }) {
    return (
    <div className="card" role="status" aria-live="polite">
    <span className="help">{label}</span>
    </div>
    )
    }