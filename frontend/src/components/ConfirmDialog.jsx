export default function ConfirmDialog({ title='Confirm', message, onConfirm, onCancel }) {
    return (
    <div className="card" style={{borderColor:'#334155'}}>
    <h3 style={{marginTop:0}}>{title}</h3>
    <p className="help" style={{marginTop:6}}>{message}</p>
    <div style={{display:'flex', gap:8, marginTop:12}}>
    <button className="btn btn-danger" onClick={onConfirm}>Delete</button>
    <button className="btn btn-ghost" onClick={onCancel}>Cancel</button>
    </div>
    </div>
    )
    }