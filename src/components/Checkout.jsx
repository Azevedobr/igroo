import { useState, useEffect } from 'react'
import { useCart } from '../context/CartContext'
import './Checkout.css'

function Checkout({ onConfirm }) {
  const { cartItems, total } = useCart()
  const [formData, setFormData] = useState({
    address: '',
    city: '',
    state: '',
    zipCode: '',
    paymentMethod: 'pix'
  })
  const [shipping, setShipping] = useState(0)
  const [loadingCep, setLoadingCep] = useState(false)
  
  const finalTotal = total + shipping

  const fetchCepData = async (cep) => {
    if (cep.length !== 8) return
    
    setLoadingCep(true)
    try {
      const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`)
      const data = await response.json()
      
      if (!data.erro) {
        setFormData(prev => ({
          ...prev,
          address: data.logradouro || prev.address,
          city: data.localidade || prev.city,
          state: data.uf || prev.state
        }))
        
        // Calcular frete baseado no estado
        const freteCalculado = calculateShipping(data.uf)
        setShipping(freteCalculado)
      }
    } catch (error) {
      console.error('Erro ao buscar CEP:', error)
    } finally {
      setLoadingCep(false)
    }
  }

  const calculateShipping = (state) => {
    const freteTabela = {
      'SP': 15.90,
      'RJ': 18.90,
      'MG': 22.90,
      'PR': 25.90,
      'SC': 28.90,
      'RS': 32.90,
      'GO': 35.90,
      'MT': 38.90,
      'MS': 35.90,
      'BA': 42.90,
      'PE': 45.90,
      'CE': 48.90,
      'AM': 55.90,
      'PA': 52.90
    }
    return freteTabela[state] || 45.90
  }

  const handleCepChange = (e) => {
    const cep = e.target.value.replace(/\D/g, '')
    setFormData({...formData, zipCode: cep})
    
    if (cep.length === 8) {
      fetchCepData(cep)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const order = {
      id: Date.now(),
      items: cartItems,
      total: finalTotal,
      address: formData,
      status: 'aguardando_pagamento',
      date: new Date().toISOString()
    }
    onConfirm(order)
  }

  return (
    <div className="checkout-container">
      <div className="checkout-content">
        <div className="checkout-form">
          <h2>📦 Finalizar Pedido</h2>
          
          <form onSubmit={handleSubmit}>
            <div className="form-section">
              <h3>Endereço de Entrega</h3>
              <input
                type="text"
                placeholder="Endereço completo"
                value={formData.address}
                onChange={(e) => setFormData({...formData, address: e.target.value})}
                required
              />
              <div className="form-row">
                <input
                  type="text"
                  placeholder="Cidade"
                  value={formData.city}
                  onChange={(e) => setFormData({...formData, city: e.target.value})}
                  required
                />
                <input
                  type="text"
                  placeholder="CEP"
                  value={formData.zipCode}
                  onChange={handleCepChange}
                  maxLength="8"
                  required
                />
              </div>
              {loadingCep && <div className="loading-cep">Buscando CEP...</div>}
              {shipping > 0 && (
                <div className="shipping-info">
                  📦 Frete para {formData.state}: R$ {shipping.toFixed(2)}
                </div>
              )}
            </div>

            <div className="form-section">
              <h3>Método de Pagamento</h3>
              <div className="payment-methods">
                <label className={formData.paymentMethod === 'pix' ? 'active' : ''}>
                  <input
                    type="radio"
                    value="pix"
                    checked={formData.paymentMethod === 'pix'}
                    onChange={(e) => setFormData({...formData, paymentMethod: e.target.value})}
                  />
                  <div className="payment-option">
                    <span className="payment-icon">📱</span>
                    <div>
                      <strong>PIX</strong>
                      <p>Aprovação imediata</p>
                    </div>
                  </div>
                </label>

                <label className={formData.paymentMethod === 'card' ? 'active' : ''}>
                  <input
                    type="radio"
                    value="card"
                    checked={formData.paymentMethod === 'card'}
                    onChange={(e) => setFormData({...formData, paymentMethod: e.target.value})}
                  />
                  <div className="payment-option">
                    <span className="payment-icon">💳</span>
                    <div>
                      <strong>Cartão</strong>
                      <p>Crédito ou débito</p>
                    </div>
                  </div>
                </label>

                <label className={formData.paymentMethod === 'boleto' ? 'active' : ''}>
                  <input
                    type="radio"
                    value="boleto"
                    checked={formData.paymentMethod === 'boleto'}
                    onChange={(e) => setFormData({...formData, paymentMethod: e.target.value})}
                  />
                  <div className="payment-option">
                    <span className="payment-icon">🧾</span>
                    <div>
                      <strong>Boleto</strong>
                      <p>Vencimento em 3 dias</p>
                    </div>
                  </div>
                </label>
              </div>
            </div>

            <button type="submit" className="btn-primary confirm-btn">
              Confirmar Compra - R$ {finalTotal.toFixed(2)}
            </button>
          </form>
        </div>

        <div className="order-summary">
          <h3>Resumo do Pedido</h3>
          <div className="summary-items">
            {cartItems.map(item => (
              <div key={item.id} className="summary-item">
                <span>{item.quantity}x {item.name}</span>
                <span>R$ {(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="summary-totals">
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
              <span>R$ {finalTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout