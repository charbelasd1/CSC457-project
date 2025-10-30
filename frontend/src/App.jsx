// Import routing components from React Router
import { Route, Routes } from 'react-router-dom'
// Import theme context provider for app-wide theme management
import { ThemeProvider } from './contexts/ThemeContext'
// Import shopping cart context provider for managing cart state
import { CartProvider } from './contexts/CartContext.jsx'
// Import favorites context provider for managing user's favorite products
import { FavoritesProvider } from './contexts/FavoritesContext.jsx'
// Import navigation component that appears on all pages
import Navbar from './components/Navbar.jsx'
// Import page components
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'
import ProductCreate from './pages/ProductCreate.jsx'
import ProductDetails from './pages/ProductDetails.jsx'
import ProductEdit from './pages/ProductEdit.jsx'
import ProductsList from './pages/ProductsList.jsx'

// Main App component - the root component of our application
export default function App() {
  return (
    // Wrap entire app in ThemeProvider for consistent theming
    <ThemeProvider>
      {/* Wrap app in FavoritesProvider to track favorite products */}
      <FavoritesProvider>
        {/* Wrap app in CartProvider to manage shopping cart state */}
        <CartProvider>
          {/* Main app container */}
          <div id="app">
            {/* Navigation bar component - appears on all pages */}
            <Navbar />
            {/* Main content area */}
            <main className="main-content">
              {/* Routes configuration - defines URL paths and their corresponding components */}
              <Routes>
                {/* Home page route */}
                <Route path="/" element={<Home />} />
                {/* About page route */}
                <Route path="/about" element={<About />} />
                {/* Contact page route */}
                <Route path="/contact" element={<Contact />} />
                {/* Products listing page route */}
                <Route path="/products" element={<ProductsList />} />
                {/* Product creation page route */}
                <Route path="/products/new" element={<ProductCreate />} />
                {/* Product details page route with dynamic ID parameter */}
                <Route path="/products/:id" element={<ProductDetails />} />
                {/* Product edit page route with dynamic ID parameter */}
                <Route path="/products/:id/edit" element={<ProductEdit />} />
                {/* Catch-all route for 404 Not Found pages */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            {/* Footer section - appears on all pages */}
            <footer className="footer">
              ISHTARI E · Modern Tech Gadgets · React + Redux + Router
            </footer>
          </div>
        </CartProvider>
      </FavoritesProvider>
    </ThemeProvider>
  )
}