import { useState } from 'react'
import { useCart } from '../context/CartContext'
import './ProductDetail.css'

function ProductDetail({ product, onBack, onViewSupplier }) {
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const { addToCart } = useCart()

  const handleAddToCart = () => {
    addToCart({ ...product, quantity })
  }

  const images = [
    'https://via.placeholder.com/500x400/4caf50/white?text=Produto+1',
    'https://via.placeholder.com/500x400/2e7d32/white?text=Produto+2',
    'https://via.placeholder.com/500x400/66bb6a/white?text=Produto+3'
  ]

  return (
    <div className="product-detail">
      <button className="back-btn" onClick={onBack}>
        ← Voltar
      </button>
      
      <div className="product-detail-content">
        <div className="product-images">
          <div className="main-image">
            <img src={images[selectedImage]} alt={product.name} />
          </div>
          <div className="image-thumbnails">
            {images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`${product.name} ${index + 1}`}
                className={selectedImage === index ? 'active' : ''}
                onClick={() => setSelectedImage(index)}
              />
            ))}
          </div>
        </div>

        <div className="product-info">
          <h1>{product.name}</h1>
          <div className="price">R$ {product.price}</div>
          
          <div className="seller-info">
            <h3>Vendido por</h3>
            <div className="seller" onClick={() => onViewSupplier(product.supplier)}>
              <div className="seller-avatar">🏭</div>
              <div>
                <div className="seller-name">{product.supplier}</div>
                <div className="seller-rating">⭐ 4.8 (127 avaliações)</div>
              </div>
            </div>
          </div>

          <div className="product-description">
            <h3>Descrição</h3>
            <p>
              {product.description || 'Produto de alta qualidade para uso agrícola. Desenvolvido com tecnologia avançada para garantir máxima eficiência e resultados superiores na sua plantação.'}
            </p>
            
            <div className="specifications">
              <h4>Especificações:</h4>
              <ul>
                <li>Categoria: {product.category}</li>
                <li>Marca: Premium Agro</li>
                <li>Peso: 25kg</li>
                <li>Validade: 24 meses</li>
              </ul>
            </div>
          </div>

          <div className="purchase-section">
            <div className="quantity-selector">
              <label>Quantidade:</label>
              <div className="quantity-controls">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
            </div>
            
            <button className="btn-primary add-to-cart" onClick={handleAddToCart}>
              Adicionar ao Carrinho
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail