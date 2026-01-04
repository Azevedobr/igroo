import './ProductSearch.css'

function ProductSearch({ searchTerm, setSearchTerm }) {
  return (
    <div className="search-container">
      <div className="search-box">
        <input
          type="text"
          placeholder="Busque por fertilizantes, sementes, defensivos..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <button className="btn-primary search-btn">🔍 Buscar</button>
      </div>
      <div className="search-filters">
        <button className="filter-btn">Fertilizantes</button>
        <button className="filter-btn">Sementes</button>
        <button className="filter-btn">Defensivos</button>
        <button className="filter-btn">Equipamentos</button>
      </div>
    </div>
  )
}

export default ProductSearch