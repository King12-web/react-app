import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="flex-grow-1 d-flex flex-column justify-content-center align-items-center text-center px-3 py-5">
        <p className="display-1 fw-bold mb-0">404</p>
        <h1 className="h3 fw-bold">Page Not Found</h1>
        <p className="text-secondary mb-4">Sorry, the page you are looking for does not exist.</p>
        <Link to="/" className="btn btn-primary btn-lg fw-semibold rounded-3">Back to home</Link>
    </div>
  )
}

export default NotFound
