import { Route, Routes } from 'react-router-dom'
import { ThemeProvider } from './contexts/ThemeContext'
import { CartProvider } from './contexts/CartContext.jsx'
import { FavoritesProvider } from './contexts/FavoritesContext.jsx'
import Navbar from './components/Navbar.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'
import ProductCreate from './pages/ProductCreate.jsx'
import ProductDetails from './pages/ProductDetails.jsx'
import ProductEdit from './pages/ProductEdit.jsx'
import ProductsList from './pages/ProductsList.jsx'

export default function App() {
  return (
    <ThemeProvider>
      <FavoritesProvider>
        <CartProvider>
          <div id="app">
            <Navbar />
            <main className="main-content">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/products" element={<ProductsList />} />
                <Route path="/products/new" element={<ProductCreate />} />
                <Route path="/products/:id" element={<ProductDetails />} />
                <Route path="/products/:id/edit" element={<ProductEdit />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <footer className="footer">
              ISHTARI E · Modern Tech Gadgets · React + Redux + Router
            </footer>
          </div>
        </CartProvider>
      </FavoritesProvider>
    </ThemeProvider>
  )
}