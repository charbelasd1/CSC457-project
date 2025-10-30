// ConfirmDialog component - Reusable confirmation dialog for user actions that need verification
export default function ConfirmDialog({ 
    title='Confirm',  // Dialog title with default value 'Confirm'
    message,          // Message explaining what the user is confirming
    onConfirm,        // Function to call when user confirms the action
    onCancel          // Function to call when user cancels the action
}) {
    return (
        // Main container with card styling and slate blue border
        <div className="card" style={{borderColor:'#334155'}}>
            {/* Dialog title */}
            <h3 style={{marginTop:0}}>{title}</h3>
            
            {/* Confirmation message with help styling */}
            <p className="help" style={{marginTop:6}}>{message}</p>
            
            {/* Button container with flex layout */}
            <div style={{display:'flex', gap:8, marginTop:12}}>
                {/* Delete/Confirm button with danger styling */}
                <button className="btn btn-danger" onClick={onConfirm}>Delete</button>
                
                {/* Cancel button with ghost styling */}
                <button className="btn btn-ghost" onClick={onCancel}>Cancel</button>
            </div>
        </div>
    )
}