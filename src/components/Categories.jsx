import './Categories.css'

const categories = [
  { id: 1, name: 'Sementes', icon: '🌱', count: 245 },
  { id: 2, name: 'Fertilizantes', icon: '🧪', count: 189 },
  { id: 3, name: 'Defensivos', icon: '🛡️', count: 156 },
  { id: 4, name: 'Equipamentos', icon: '🚜', count: 98 }
]

function Categories({ onSelectCategory }) {
  return (
    <div className="categories-section">
      <h2>Categorias</h2>
      <div className="categories-grid">
        {categories.map(category => (
          <div 
            key={category.id}
            className="category-card"
            onClick={() => onSelectCategory(category.name.toLowerCase())}
          >
            <div className="category-icon">{category.icon}</div>
            <div className="category-info">
              <h3>{category.name}</h3>
              <span>{category.count} produtos</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Categories