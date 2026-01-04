import { useState } from 'react'
import { useCart } from '../context/CartContext'
import './Profile.css'

function Profile({ user, onLogout, onNavigate }) {
  const { orders } = useCart()
  const [activeTab, setActiveTab] = useState('dados')
  const [darkMode, setDarkMode] = useState(false)

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
    document.body.classList.toggle('dark-mode', !darkMode)
  }

  const mockProducts = [
    { id: 1, name: 'Fertilizante NPK Premium', price: 89.90, stock: 150, sales: 45 },
    { id: 2, name: 'Semente Milho Híbrido', price: 245.00, stock: 80, sales: 23 },
    { id: 3, name: 'Defensivo Orgânico', price: 156.50, stock: 200, sales: 67 }
  ]

  const renderTabContent = () => {
    switch (activeTab) {
      case 'dados':
        return (
          <div className="tab-content">
            <h3>📋 Dados Pessoais</h3>
            <div className="user-info-grid">
              <div className="info-item">
                <label>Nome:</label>
                <span>{user.name || 'Não informado'}</span>
              </div>
              <div className="info-item">
                <label>E-mail:</label>
                <span>{user.email}</span>
              </div>
              <div className="info-item">
                <label>Tipo de Conta:</label>
                <span className="user-type-badge">
                  {user.userType === 'produtor' ? '👨‍🌾 Produtor' : '🏭 Fornecedor'}
                </span>
              </div>
              <div className="info-item">
                <label>Membro desde:</label>
                <span>Janeiro 2024</span>
              </div>
            </div>
            <button className="btn-secondary edit-btn">✏️ Editar Perfil</button>
          </div>
        )

      case 'compras':
        return (
          <div className="tab-content">
            <h3>🛒 Minhas Compras</h3>
            {orders.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📦</div>
                <p>Você ainda não fez nenhuma compra</p>
              </div>
            ) : (
              <div className="purchases-list">
                {orders.slice(0, 3).map(order => (
                  <div key={order.id} className="purchase-item">
                    <div className="purchase-info">
                      <strong>Pedido #{order.id}</strong>
                      <span>{new Date(order.date).toLocaleDateString('pt-BR')}</span>
                    </div>
                    <div className="purchase-total">R$ {order.total.toFixed(2)}</div>
                  </div>
                ))}
                <button className="btn-primary">Ver Todas as Compras</button>
              </div>
            )}
          </div>
        )

      case 'produtos':
        return (
          <div className="tab-content">
            <h3>📦 Meus Produtos</h3>
            <div className="products-stats">
              <div className="stat-card">
                <div className="stat-number">3</div>
                <div className="stat-label">Produtos Ativos</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">135</div>
                <div className="stat-label">Vendas Totais</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">R$ 12.450</div>
                <div className="stat-label">Faturamento</div>
              </div>
            </div>
            <div className="products-list">
              {mockProducts.map(product => (
                <div key={product.id} className="product-item">
                  <div className="product-info">
                    <strong>{product.name}</strong>
                    <span>Estoque: {product.stock} | Vendas: {product.sales}</span>
                  </div>
                  <div className="product-price">R$ {product.price.toFixed(2)}</div>
                  <button className="btn-secondary">Editar</button>
                </div>
              ))}
              <button className="btn-primary">+ Adicionar Produto</button>
            </div>
          </div>
        )

      case 'configuracoes':
        return (
          <div className="tab-content">
            <h3>⚙️ Configurações</h3>
            <div className="settings-list">
              <div className="setting-item">
                <div className="setting-info">
                  <strong>Notificações por E-mail</strong>
                  <span>Receber atualizações sobre pedidos</span>
                </div>
                <label className="toggle">
                  <input type="checkbox" defaultChecked />
                  <span className="slider"></span>
                </label>
              </div>
              <div className="setting-item">
                <div className="setting-info">
                  <strong>Notificações Push</strong>
                  <span>Alertas em tempo real</span>
                </div>
                <label className="toggle">
                  <input type="checkbox" />
                  <span className="slider"></span>
                </label>
              </div>
              <div className="setting-item">
                <div className="setting-info">
                  <strong>Tema Escuro</strong>
                  <span>Alterar aparência do site</span>
                </div>
                <label className="toggle">
                  <input type="checkbox" checked={darkMode} onChange={toggleDarkMode} />
                  <span className="slider"></span>
                </label>
              </div>
              <div className="setting-item">
                <div className="setting-info">
                  <strong>Privacidade</strong>
                  <span>Controlar visibilidade do perfil</span>
                </div>
                <button className="btn-secondary">Configurar</button>
              </div>
            </div>
          </div>
        )

      case 'suporte':
        return (
          <div className="tab-content">
            <h3>🆘 Suporte</h3>
            <div className="support-options">
              <div className="support-card">
                <div className="support-icon">💬</div>
                <div className="support-info">
                  <strong>Chat Online</strong>
                  <span>Fale conosco em tempo real</span>
                </div>
                <button className="btn-primary">Iniciar Chat</button>
              </div>
              <div className="support-card">
                <div className="support-icon">📧</div>
                <div className="support-info">
                  <strong>E-mail</strong>
                  <span>suporte@agromarket.com</span>
                </div>
                <button className="btn-secondary">Enviar E-mail</button>
              </div>
              <div className="support-card">
                <div className="support-icon">📞</div>
                <div className="support-info">
                  <strong>Telefone</strong>
                  <span>(11) 9999-9999</span>
                </div>
                <button className="btn-secondary">Ligar</button>
              </div>
              <div className="support-card">
                <div className="support-icon">❓</div>
                <div className="support-info">
                  <strong>FAQ</strong>
                  <span>Perguntas frequentes</span>
                </div>
                <button className="btn-secondary" onClick={() => onNavigate('faq')}>Ver FAQ</button>
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="profile-container">
      <div className="profile-header">
        <div className="profile-avatar">
          {user.userType === 'produtor' ? '👨‍🌾' : '🏭'}
        </div>
        <div className="profile-info">
          <h2>{user.name || user.email?.split('@')[0] || 'Usuário'}</h2>
          <p>{user.userType === 'produtor' ? 'Produtor Rural' : 'Fornecedor de Insumos'}</p>
        </div>
      </div>

      <div className="profile-content">
        <div className="profile-tabs">
          <button 
            className={`tab ${activeTab === 'dados' ? 'active' : ''}`}
            onClick={() => setActiveTab('dados')}
          >
            📋 Dados
          </button>
          
          {user.userType === 'produtor' ? (
            <button 
              className={`tab ${activeTab === 'compras' ? 'active' : ''}`}
              onClick={() => setActiveTab('compras')}
            >
              🛒 Compras
            </button>
          ) : (
            <button 
              className={`tab ${activeTab === 'produtos' ? 'active' : ''}`}
              onClick={() => setActiveTab('produtos')}
            >
              📦 Produtos
            </button>
          )}
          
          <button 
            className={`tab ${activeTab === 'configuracoes' ? 'active' : ''}`}
            onClick={() => setActiveTab('configuracoes')}
          >
            ⚙️ Configurações
          </button>
          
          <button 
            className={`tab ${activeTab === 'suporte' ? 'active' : ''}`}
            onClick={() => setActiveTab('suporte')}
          >
            🆘 Suporte
          </button>
          
          <button className="tab logout-tab" onClick={onLogout}>
            🚪 Sair
          </button>
        </div>

        <div className="profile-main">
          {renderTabContent()}
        </div>
      </div>
    </div>
  )
}

export default Profile