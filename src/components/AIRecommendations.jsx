import { useState } from 'react'
import { useCart } from '../context/CartContext'
import './AIRecommendations.css'

const recommendations = [
  { id: 1, name: 'Fertilizante NPK 20-05-20', reason: 'Ideal para sua cultura de milho', price: 89.90, image: '🌱' },
  { id: 2, name: 'Semente Soja Transgênica', reason: 'Alta produtividade na sua região', price: 180.00, image: '🌿' },
  { id: 3, name: 'Herbicida Pós-Emergente', reason: 'Controle eficaz de plantas daninhas', price: 145.50, image: '🧪' },
  { id: 4, name: 'Adubo Orgânico Premium', reason: 'Melhora a qualidade do solo', price: 95.00, image: '🍃' }
]

function AIRecommendations() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const { addToCart } = useCart()

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % recommendations.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + recommendations.length) % recommendations.length)
  }

  return (
    <div className="ai-recommendations">
      <div className="recommendations-header">
        <h2>🤖 Recomendações IA para Você</h2>
        <p>Produtos selecionados especialmente para sua lavoura</p>
      </div>
      
      <div className="carousel-container">
        <button className="carousel-btn prev" onClick={prevSlide}>‹</button>
        
        <div className="carousel-track">
          {recommendations.map((product, index) => (
            <div 
              key={product.id}
              className={`recommendation-card ${index === currentIndex ? 'active' : ''}`}
              style={{ transform: `translateX(${(index - currentIndex) * 100}%)` }}
            >
              <div className="product-image">{product.image}</div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="ai-reason">{product.reason}</p>
                <div className="price">R$ {product.price.toFixed(2)}</div>
                <button className="btn-primary" onClick={() => addToCart(product)}>Adicionar ao Carrinho</button>
              </div>
            </div>
          ))}
        </div>
        
        <button className="carousel-btn next" onClick={nextSlide}>›</button>
      </div>
      
      <div className="carousel-dots">
        {recommendations.map((_, index) => (
          <button
            key={index}
            className={`dot ${index === currentIndex ? 'active' : ''}`}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>
    </div>
  )
}

export default AIRecommendations