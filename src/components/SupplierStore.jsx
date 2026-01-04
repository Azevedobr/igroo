import { useState } from 'react'
import './SupplierStore.css'

function SupplierStore({ supplier, onBack, onSelectProduct }) {
  const [activeTab, setActiveTab] = useState('products')

  const supplierData = {
    name: supplier,
    logo: '🏭',
    rating: 4.8,
    reviews: 127,
    location: 'São Paulo, SP',
    founded: '2015',
    description: 'Empresa líder em insumos agrícolas com mais de 8 anos de experiência no mercado. Oferecemos produtos de alta qualidade para maximizar a produtividade da sua plantação.',
    products: [
      { id: 1, name: 'Fertilizante NPK 20-05-20', price: '89.90', category: 'Fertilizantes', image: 'https://via.placeholder.com/200x150/4caf50/white?text=NPK' },
      { id: 2, name: 'Herbicida Glifosato 480g/L', price: '45.50', category: 'Defensivos', image: 'https://via.placeholder.com/200x150/2e7d32/white?text=Herbicida' },
      { id: 3, name: 'Sementes Milho Híbrido', price: '120.00', category: 'Sementes', image: 'https://via.placeholder.com/200x150/66bb6a/white?text=Sementes' },
      { id: 4, name: 'Adubo Orgânico 25kg', price: '35.90', category: 'Fertilizantes', image: 'https://via.placeholder.com/200x150/81c784/white?text=Adubo' }
    ]
  }

  return (
    <div className="supplier-store">
      <button className="back-btn" onClick={onBack}>
        ← Voltar
      </button>

      <div className="supplier-header">
        <div className="supplier-info">
          <div className="supplier-logo">{supplierData.logo}</div>
          <div className="supplier-details">
            <h1>{supplierData.name}</h1>
            <div className="supplier-rating">
              ⭐ {supplierData.rating} ({supplierData.reviews} avaliações)
            </div>
            <div className="supplier-location">📍 {supplierData.location}</div>
          </div>
        </div>
        <div className="supplier-stats">
          <div className="stat">
            <div className="stat-number">{supplierData.products.length}</div>
            <div className="stat-label">Produtos</div>
          </div>
          <div className="stat">
            <div className="stat-number">{supplierData.founded}</div>
            <div className="stat-label">Fundada</div>
          </div>
        </div>
      </div>

      <div className="store-tabs">
        <button 
          className={`tab ${activeTab === 'products' ? 'active' : ''}`}
          onClick={() => setActiveTab('products')}
        >
          Produtos
        </button>
        <button 
          className={`tab ${activeTab === 'about' ? 'active' : ''}`}
          onClick={() => setActiveTab('about')}
        >
          Sobre a Empresa
        </button>
      </div>

      <div className="store-content">
        {activeTab === 'products' && (
          <div className="products-grid">
            {supplierData.products.map(product => (
              <div key={product.id} className="product-card" onClick={() => onSelectProduct(product)}>
                <img src={product.image} alt={product.name} />
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <div className="product-category">{product.category}</div>
                  <div className="product-price">R$ {product.price}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'about' && (
          <div className="about-section">
            <div className="about-content">
              <h2>Sobre a {supplierData.name}</h2>
              <p>{supplierData.description}</p>
              
              <div className="company-details">
                <div className="detail-item">
                  <h4>🏢 Localização</h4>
                  <p>{supplierData.location}</p>
                </div>
                <div className="detail-item">
                  <h4>📅 Fundada em</h4>
                  <p>{supplierData.founded}</p>
                </div>
                <div className="detail-item">
                  <h4>🎯 Especialidades</h4>
                  <p>Fertilizantes, Defensivos Agrícolas, Sementes</p>
                </div>
                <div className="detail-item">
                  <h4>🚚 Entrega</h4>
                  <p>Todo o território nacional</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default SupplierStore