import { useState } from 'react'
import './PriceComparison.css'

const mockSuppliers = [
  {
    name: 'AgroTech',
    price: 89.90,
    delivery: '2-3 dias',
    rating: 4.5,
    reviews: 234,
    location: 'São Paulo - SP',
    distance: '45 km',
    germination: '95%',
    purity: '98%',
    origin: 'Nacional',
    certification: 'Orgânico',
    plantingRegions: ['Cerrado', 'Sul'],
    season: 'Safra/Safrinha',
    warranty: '6 meses',
    aiScore: 8.7
  },
  {
    name: 'FarmSupply',
    price: 92.50,
    delivery: '1-2 dias',
    rating: 4.3,
    reviews: 189,
    location: 'Ribeirão Preto - SP',
    distance: '12 km',
    germination: '92%',
    purity: '96%',
    origin: 'Importado',
    certification: 'Convencional',
    plantingRegions: ['Sudeste', 'Centro-Oeste'],
    season: 'Safra',
    warranty: '3 meses',
    aiScore: 7.8
  },
  {
    name: 'CampoVerde',
    price: 87.20,
    delivery: '3-5 dias',
    rating: 4.7,
    reviews: 312,
    location: 'Campinas - SP',
    distance: '78 km',
    germination: '97%',
    purity: '99%',
    origin: 'Nacional',
    certification: 'Orgânico Premium',
    plantingRegions: ['Todo Brasil'],
    season: 'Safra/Safrinha/Terceira Safra',
    warranty: '12 meses',
    aiScore: 9.2
  }
]

function PriceComparison({ product, onCompare }) {
  const [sortBy, setSortBy] = useState('aiScore')
  
  const sortedSuppliers = [...mockSuppliers].sort((a, b) => {
    switch(sortBy) {
      case 'price': return a.price - b.price
      case 'rating': return b.rating - a.rating
      case 'distance': return parseFloat(a.distance) - parseFloat(b.distance)
      case 'aiScore': return b.aiScore - a.aiScore
      default: return 0
    }
  })
  
  const bestPrice = Math.min(...mockSuppliers.map(s => s.price))
  const bestRating = Math.max(...mockSuppliers.map(s => s.rating))
  const bestAI = Math.max(...mockSuppliers.map(s => s.aiScore))

  return (
    <div className="price-comparison">
      <h3>🔍 Comparação Detalhada - {product.name}</h3>
      
      <div className="comparison-controls">
        <label>Ordenar por:</label>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="aiScore">🤖 Recomendação IA</option>
          <option value="price">💰 Menor Preço</option>
          <option value="rating">⭐ Melhor Avaliação</option>
          <option value="distance">📍 Mais Próximo</option>
        </select>
      </div>
      
      <div className="suppliers-grid">
        {sortedSuppliers.map((supplier, index) => (
          <div key={index} className={`supplier-detailed-card ${supplier.aiScore === bestAI ? 'ai-recommended' : ''}`}>
            <div className="supplier-header">
              <div className="supplier-name">
                <strong>{supplier.name}</strong>
                {supplier.aiScore === bestAI && <span className="ai-badge">🤖 IA Recomenda</span>}
                {supplier.price === bestPrice && <span className="price-badge">💰 Melhor Preço</span>}
                {supplier.rating === bestRating && <span className="rating-badge">⭐ Top Rated</span>}
              </div>
              <div className="ai-score">Score IA: {supplier.aiScore}/10</div>
            </div>
            
            <div className="supplier-main-info">
              <div className="price-section">
                <span className="price">R$ {supplier.price.toFixed(2)}</span>
                <span className="per-unit">/saca 60kg</span>
              </div>
              
              <div className="rating-section">
                <span className="rating">⭐ {supplier.rating}</span>
                <span className="reviews">({supplier.reviews} avaliações)</span>
              </div>
            </div>
            
            <div className="supplier-details">
              <div className="detail-row">
                <span className="label">📍 Localização:</span>
                <span>{supplier.location} ({supplier.distance})</span>
              </div>
              
              <div className="detail-row">
                <span className="label">📦 Entrega:</span>
                <span>{supplier.delivery}</span>
              </div>
              
              <div className="detail-row">
                <span className="label">🌱 Germinação:</span>
                <span className="highlight">{supplier.germination}</span>
              </div>
              
              <div className="detail-row">
                <span className="label">✅ Pureza:</span>
                <span className="highlight">{supplier.purity}</span>
              </div>
              
              <div className="detail-row">
                <span className="label">🏭 Origem:</span>
                <span>{supplier.origin}</span>
              </div>
              
              <div className="detail-row">
                <span className="label">🏆 Certificação:</span>
                <span className="certification">{supplier.certification}</span>
              </div>
              
              <div className="detail-row">
                <span className="label">🗺️ Regiões Ideais:</span>
                <span>{supplier.plantingRegions.join(', ')}</span>
              </div>
              
              <div className="detail-row">
                <span className="label">📅 Época de Plantio:</span>
                <span>{supplier.season}</span>
              </div>
              
              <div className="detail-row">
                <span className="label">🛡️ Garantia:</span>
                <span>{supplier.warranty}</span>
              </div>
            </div>
            
            <button className="btn-primary">Comprar Agora</button>
          </div>
        ))}
      </div>
      
      <div className="comparison-summary">
        <h4>📊 Resumo da Comparação</h4>
        <div className="summary-stats">
          <div className="stat">
            <span>💰 Economia máxima:</span>
            <strong>R$ {(Math.max(...mockSuppliers.map(s => s.price)) - bestPrice).toFixed(2)}</strong>
          </div>
          <div className="stat">
            <span>🤖 Melhor recomendação IA:</span>
            <strong>{sortedSuppliers[0].name} ({sortedSuppliers[0].aiScore}/10)</strong>
          </div>
          <div className="stat">
            <span>⭐ Melhor avaliado:</span>
            <strong>{mockSuppliers.find(s => s.rating === bestRating).name} ({bestRating}★)</strong>
          </div>
        </div>
        {onCompare && (
          <button className="compare-detailed-btn" onClick={onCompare}>
            🔍 Ver Comparação Detalhada
          </button>
        )}
      </div>
    </div>
  )
}

export default PriceComparison