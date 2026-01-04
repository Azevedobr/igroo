import { useState } from 'react'
import { CartProvider, useCart } from './context/CartContext'
import LandingPage from './components/LandingPage'
import Auth from './components/Auth'
import Header from './components/Header'
import AIRecommendations from './components/AIRecommendations'
import Categories from './components/Categories'
import ProductSearch from './components/ProductSearch'
import ProductList from './components/ProductList'
import ProductFilters from './components/ProductFilters'
import PriceComparison from './components/PriceComparison'
import ComparisonPage from './components/ComparisonPage'
import ProductDetail from './components/ProductDetail'
import SupplierStore from './components/SupplierStore'
import Cart from './components/Cart'
import Checkout from './components/Checkout'
import OrderConfirmed from './components/OrderConfirmed'
import OrderTracking from './components/OrderTracking'
import OrderHistory from './components/OrderHistory'
import Profile from './components/Profile'
import FAQ from './components/FAQ'
import './App.css'

function AppContent() {
  const [user, setUser] = useState(null)
  const [currentPage, setCurrentPage] = useState('landing')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [selectedSupplier, setSelectedSupplier] = useState(null)
  const [filters, setFilters] = useState({})
  const [selectedCategory, setSelectedCategory] = useState('')
  const [confirmedOrder, setConfirmedOrder] = useState(null)
  const { addOrder } = useCart()

  const handleLogin = (userData) => {
    setUser(userData)
  }

  const handleLogout = () => {
    setUser(null)
    setCurrentPage('landing')
  }

  const handleCategorySelect = (category) => {
    setSelectedCategory(category)
    setSearchTerm('')
  }

  const handleCheckout = () => {
    setCurrentPage('checkout')
  }

  const handleOrderConfirm = (order) => {
    addOrder(order)
    setConfirmedOrder(order)
    setCurrentPage('confirmed')
  }

  if (currentPage === 'landing' && !user) {
    return <LandingPage onGetStarted={() => setCurrentPage('auth')} />
  }

  if (currentPage === 'auth' && !user) {
    return <Auth onLogin={handleLogin} />
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'comparison':
        return <ComparisonPage 
          product={selectedProduct} 
          onBack={() => setCurrentPage('home')} 
        />
      case 'product':
        return <ProductDetail 
          product={selectedProduct} 
          onBack={() => setCurrentPage('home')} 
          onViewSupplier={(supplier) => {
            setSelectedSupplier(supplier)
            setCurrentPage('supplier')
          }}
        />
      case 'supplier':
        return <SupplierStore 
          supplier={selectedSupplier} 
          onBack={() => setCurrentPage('home')}
          onSelectProduct={(product) => {
            setSelectedProduct(product)
            setCurrentPage('product')
          }}
        />
      case 'cart':
        return <Cart onCheckout={handleCheckout} />
      case 'checkout':
        return <Checkout onConfirm={handleOrderConfirm} />
      case 'confirmed':
        return <OrderConfirmed 
          order={confirmedOrder} 
          onViewHistory={() => setCurrentPage('history')}
          onViewTracking={() => setCurrentPage('tracking')}
        />
      case 'tracking':
        return <OrderTracking 
          order={confirmedOrder} 
          onBack={() => setCurrentPage('confirmed')}
        />
      case 'history':
        return <OrderHistory />
      case 'profile':
        return <Profile 
          user={user} 
          onLogout={handleLogout}
          onNavigate={(page) => setCurrentPage(page)}
        />
      case 'faq':
        return <FAQ onBack={() => setCurrentPage('profile')} />
      default:
        return (
          <>
            {user?.userType === 'produtor' && <AIRecommendations />}
            <Categories onSelectCategory={handleCategorySelect} />
            <ProductSearch searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            <div className="content-grid">
              <div className="products-section">
                <ProductList 
                  searchTerm={searchTerm} 
                  selectedCategory={selectedCategory}
                  filters={filters}
                  onSelectProduct={(product) => {
                    setSelectedProduct(product)
                    setCurrentPage('product')
                  }} 
                />
              </div>
              <div className="sidebar">
                <ProductFilters onFiltersChange={setFilters} />
                {selectedProduct && <PriceComparison 
                  product={selectedProduct} 
                  onCompare={() => setCurrentPage('comparison')}
                />}
              </div>
            </div>
          </>
        )
    }
  }

  return (
    <div className="App">
      <Header user={user} onLogout={handleLogout} currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="main-content">
        {renderPage()}
      </main>
    </div>
  )
}

function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  )
}

export default App