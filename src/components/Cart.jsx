import { useCart } from '../context/CartContext'
import './Cart.css'

function Cart({ onCheckout }) {
  const { cartItems, removeFromCart, updateQuantity, total, itemCount } = useCart()
  const shipping = 25.90

  if (cartItems.length === 0) {
    return (
      <div className="cart-container">
        <div className="cart-empty">
          <div className="empty-icon">🛒</div>
          <h2>Seu carrinho está vazio</h2>
          <p>Adicione produtos para continuar</p>
        </div>
      </div>
    )
  }

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h2>🛒 Seu Carrinho ({itemCount} itens)</h2>
      </div>

      <div className="cart-items">
        {cartItems.map(item => (
          <div key={item.id} className="cart-item">
            <div className="item-info">
              <h3>{item.name}</h3>
              <p>por {item.supplier}</p>
              <div className="item-price">R$ {item.price.toFixed(2)}</div>
            </div>
            <div className="item-controls">
              <div className="quantity-controls">
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
              </div>
              <button 
                className="remove-btn"
                onClick={() => removeFromCart(item.id)}
              >
                🗑️
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <div className="summary-row">
          <span>Subtotal:</span>
          <span>R$ {total.toFixed(2)}</span>
        </div>
        <div className="summary-row">
          <span>Frete:</span>
          <span>R$ {shipping.toFixed(2)}</span>
        </div>
        <div className="summary-row total">
          <span>Total:</span>
          <span>R$ {(total + shipping).toFixed(2)}</span>
        </div>
        <button className="btn-primary checkout-btn" onClick={onCheckout}>
          Finalizar Pedido
        </button>
      </div>
    </div>
  )
}

export default Cart