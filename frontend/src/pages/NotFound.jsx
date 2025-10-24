import { Link } from 'react-router-dom'

export default function NotFound() {
return (
<div className="container">
<div className="card" style={{textAlign:'center'}}>
<h2 style={{marginTop:0}}>404 – Not Found</h2>
<p className="help">The page you requested does not exist.</p>
<Link className="btn btn-primary" to="/">Go Home</Link>
</div>
</div>
)
}