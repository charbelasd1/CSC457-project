// Import React library - the core of React functionality
import React from 'react'
// Import ReactDOM for rendering React components in the browser
import ReactDOM from 'react-dom/client'
// Import Provider from Redux - connects React components to Redux store
import { Provider } from 'react-redux'
// Import BrowserRouter for handling client-side routing
import { BrowserRouter } from 'react-router-dom'
// Import the main App component - the root of our component tree
import App from './App.jsx'
// Import global CSS styles
import './App.css'
// Import the Redux store that holds application state
import store from './store/store.js'

// Create a React root at the 'root' DOM element and render our app
ReactDOM.createRoot(document.getElementById('root')).render(
  // StrictMode enables additional development checks and warnings
  <React.StrictMode>
    {/* Provider makes Redux store available to all nested components */}
    <Provider store={store}>
      {/* BrowserRouter enables client-side routing with URL synchronization */}
      <BrowserRouter>
        {/* Render the main App component */}
        <App />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
)