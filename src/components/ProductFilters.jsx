import { useState } from 'react'
import './ProductFilters.css'

function ProductFilters({ onFiltersChange }) {
  const [filters, setFilters] = useState({
    priceRange: [0, 1000],
    location: '',
    supplier: '',
    rating: 0
  })

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)
    onFiltersChange(newFilters)
  }

  return (
    <div className="filters-container">
      <h3>🔍 Filtros</h3>
      
      <div className="filter-group">
        <label>Faixa de Preço</label>
        <div className="price-range">
          <input
            type="range"
            min="0"
            max="1000"
            value={filters.priceRange[1]}
            onChange={(e) => handleFilterChange('priceRange', [0, parseInt(e.target.value)])}
          />
          <span>Até R$ {filters.priceRange[1]}</span>
        </div>
      </div>

      <div className="filter-group">
        <label>Localização</label>
        <select 
          value={filters.location}
          onChange={(e) => handleFilterChange('location', e.target.value)}
        >
          <option value="">Todas as regiões</option>
          <option value="sp">São Paulo</option>
          <option value="mg">Minas Gerais</option>
          <option value="pr">Paraná</option>
          <option value="rs">Rio Grande do Sul</option>
        </select>
      </div>

      <div className="filter-group">
        <label>Fornecedor</label>
        <select 
          value={filters.supplier}
          onChange={(e) => handleFilterChange('supplier', e.target.value)}
        >
          <option value="">Todos os fornecedores</option>
          <option value="agrotech">AgroTech</option>
          <option value="seedcorp">SeedCorp</option>
          <option value="chemagro">ChemAgro</option>
          <option value="fertilmax">FertilMax</option>
        </select>
      </div>

      <div className="filter-group">
        <label>Avaliação Mínima</label>
        <div className="rating-filter">
          {[1, 2, 3, 4, 5].map(star => (
            <button
              key={star}
              className={`star ${star <= filters.rating ? 'active' : ''}`}
              onClick={() => handleFilterChange('rating', star)}
            >
              ⭐
            </button>
          ))}
        </div>
      </div>

      <button 
        className="btn-secondary clear-filters"
        onClick={() => {
          const clearFilters = { priceRange: [0, 1000], location: '', supplier: '', rating: 0 }
          setFilters(clearFilters)
          onFiltersChange(clearFilters)
        }}
      >
        Limpar Filtros
      </button>
    </div>
  )
}

export default ProductFilters