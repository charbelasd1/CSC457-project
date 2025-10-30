// Import axios library 
import axios from 'axios'

// Create a configured axios instance with predefined settings
const client = axios.create({
  // Set the base URL for all requests to our backend server running on port 4000
  baseURL: 'http://localhost:4000',
  // Define default headers for all requests - specifying we're sending JSON data
  headers: { 'Content-Type': 'application/json' }
})

// Export the configured client for use throughout the application
export default client