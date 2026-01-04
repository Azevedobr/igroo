import { useCart } from '../context/CartContext'
import './Header.css'

function Header({ user, onLogout, currentPage, setCurrentPage }) {
  const { itemCount } = useCart()

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo" onClick={() => setCurrentPage('home')}>
          <h1>🌾 Kampo</h1>
          <span>Marketplace Inteligente de Insumos</span>
        </div>
        <nav className="nav">
          <div className="nav-links">
            <button 
              className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
              onClick={() => setCurrentPage('home')}
            >
              Início
            </button>
            <button 
              className={`nav-link cart-link ${currentPage === 'cart' ? 'active' : ''}`}
              onClick={() => setCurrentPage('cart')}
            >
              🛍️ Carrinho
              {itemCount > 0 && <span className="cart-count">{itemCount}</span>}
            </button>
            <button 
              className={`nav-link ${currentPage === 'history' ? 'active' : ''}`}
              onClick={() => setCurrentPage('history')}
            >
              📋 Pedidos
            </button>
            <button 
              className={`nav-link ${currentPage === 'profile' ? 'active' : ''}`}
              onClick={() => setCurrentPage('profile')}
            >
              👤 Perfil
            </button>
          </div>
          <div className="user-info">
            <span className="user-type">
              {user?.userType === 'produtor' ? '👨‍🌾' : '🏭'}
            </span>
            <span className="user-name">
              Olá, {user?.name || user?.email?.split('@')[0] || 'Usuário'}
            </span>
          </div>
          <button className="btn-secondary" onClick={onLogout}>Sair</button>
        </nav>
      </div>
    </header>
  )
}

export default Header