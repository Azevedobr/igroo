import { useState, useEffect } from 'react'
import { useCart } from '../context/CartContext'
import './ProductList.css'

const mockProducts = [
  // Sementes
  { id: 1, name: 'Semente Milho Híbrido Premium', category: 'Sementes', price: 245.00, supplier: 'SeedCorp', rating: 4.8, description: 'Semente de milho híbrido de alta produtividade, resistente a pragas e doenças.' },
  { id: 2, name: 'Semente Soja Transgênica', category: 'Sementes', price: 189.90, supplier: 'BioSeeds', rating: 4.7, description: 'Semente de soja geneticamente modificada com resistência a herbicidas.' },
  { id: 3, name: 'Semente Feijão Carioca', category: 'Sementes', price: 78.50, supplier: 'AgroSementes', rating: 4.5, description: 'Semente de feijão carioca tradicional, alta germinação e produtividade.' },
  { id: 4, name: 'Semente Algodão BT', category: 'Sementes', price: 320.00, supplier: 'CottonTech', rating: 4.6, description: 'Semente de algodão com tecnologia BT para controle de pragas.' },
  
  // Fertilizantes
  { id: 5, name: 'Fertilizante NPK 20-05-20', category: 'Fertilizantes', price: 89.90, supplier: 'FertilMax', rating: 4.5, description: 'Fertilizante completo com nitrogênio, fósforo e potássio para todas as culturas.' },
  { id: 6, name: 'Ureia 45% Nitrogênio', category: 'Fertilizantes', price: 67.80, supplier: 'AgroNutri', rating: 4.6, description: 'Fertilizante nitrogenado de alta concentração para crescimento vegetativo.' },
  { id: 7, name: 'Superfosfato Simples', category: 'Fertilizantes', price: 45.90, supplier: 'FosfoAgro', rating: 4.3, description: 'Fonte de fósforo e enxofre para desenvolvimento radicular.' },
  { id: 8, name: 'Cloreto de Potássio', category: 'Fertilizantes', price: 78.90, supplier: 'PotassioBrasil', rating: 4.4, description: 'Fertilizante potássico para melhoria da qualidade dos frutos.' },
  
  // Defensivos
  { id: 9, name: 'Herbicida Glifosato 480g/L', category: 'Defensivos', price: 156.50, supplier: 'ChemAgro', rating: 4.2, description: 'Herbicida sistêmico não seletivo para controle de plantas daninhas.' },
  { id: 10, name: 'Inseticida Cipermetrina', category: 'Defensivos', price: 89.90, supplier: 'DefensaVerde', rating: 4.5, description: 'Inseticida piretroide para controle de pragas em diversas culturas.' },
  { id: 11, name: 'Fungicida Tebuconazol', category: 'Defensivos', price: 134.90, supplier: 'FungiProtect', rating: 4.3, description: 'Fungicida sistêmico preventivo e curativo contra doenças fúngicas.' },
  { id: 12, name: 'Herbicida 2,4-D Amina', category: 'Defensivos', price: 67.90, supplier: 'HerbiTech', rating: 4.1, description: 'Herbicida seletivo para controle de plantas daninhas de folha larga.' },
  
  // Equipamentos
  { id: 13, name: 'Pulverizador Costal 20L', category: 'Equipamentos', price: 189.90, supplier: 'AgroEquip', rating: 4.6, description: 'Pulverizador costal com bomba de pressão para aplicação de defensivos.' },
  { id: 14, name: 'Semeadora Manual', category: 'Equipamentos', price: 245.00, supplier: 'PlantaTech', rating: 4.4, description: 'Semeadora manual de precisão para plantio direto de sementes.' },
  { id: 15, name: 'Enxada Rotativa Elétrica', category: 'Equipamentos', price: 567.90, supplier: 'MotorAgro', rating: 4.7, description: 'Enxada rotativa elétrica para preparo do solo em pequenas áreas.' },
  { id: 16, name: 'Bomba D’água Centrífuga', category: 'Equipamentos', price: 389.90, supplier: 'HidroMax', rating: 4.5, description: 'Bomba centrífuga para irrigação e abastecimento de água.' }
]

function ProductList({ searchTerm, selectedCategory, filters, onSelectProduct }) {
  const [products, setProducts] = useState(mockProducts)
  const { addToCart } = useCart()

  useEffect(() => {
    let filtered = mockProducts
    
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }
    
    if (selectedCategory) {
      filtered = filtered.filter(product =>
        product.category.toLowerCase().includes(selectedCategory)
      )
    }
    
    if (filters.priceRange) {
      filtered = filtered.filter(product =>
        product.price <= filters.priceRange[1]
      )
    }
    
    if (filters.rating) {
      filtered = filtered.filter(product =>
        product.rating >= filters.rating
      )
    }
    
    setProducts(filtered)
  }, [searchTerm, selectedCategory, filters])

  return (
    <div className="product-list">
      <h2>Produtos Encontrados ({products.length})</h2>
      <div className="products-grid">
        {products.map(product => (
          <div key={product.id} className="product-card" onClick={() => onSelectProduct(product)}>
            <div className="product-header">
              <h3>{product.name}</h3>
              <span className="category">{product.category}</span>
            </div>
            <div className="product-info">
              <div className="price">{product.price.toFixed(2)}</div>
              <div className="supplier">por {product.supplier}</div>
              <div className="rating">⭐ {product.rating}</div>
            </div>
            <div className="product-actions">
              <button className="btn-secondary" onClick={(e) => { e.stopPropagation(); onSelectProduct(product); }}>Comparar</button>
              <button className="btn-primary" onClick={(e) => { e.stopPropagation(); addToCart(product); }}>Adicionar ao Carrinho</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProductList