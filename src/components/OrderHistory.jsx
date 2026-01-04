import { useState } from 'react'
import { useCart } from '../context/CartContext'
import './OrderHistory.css'

function OrderHistory() {
  const { orders } = useCart()
  const [selectedOrder, setSelectedOrder] = useState(null)

  const getStatusInfo = (status) => {
    const statusMap = {
      aguardando_pagamento: { icon: '⏳', text: 'Aguardando Pagamento', color: '#ffc107' },
      em_transporte: { icon: '🚚', text: 'Em Transporte', color: '#17a2b8' },
      entregue: { icon: '✅', text: 'Entregue', color: '#28a745' }
    }
    return statusMap[status] || statusMap.aguardando_pagamento
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (orders.length === 0) {
    return (
      <div className="order-history-container">
        <div className="history-empty">
          <div className="empty-icon">📦</div>
          <h2>Nenhum pedido encontrado</h2>
          <p>Você ainda não fez nenhum pedido</p>
        </div>
      </div>
    )
  }

  return (
    <div className="order-history-container">
      <div className="history-header">
        <h2>📋 Histórico de Pedidos</h2>
        <p>{orders.length} pedido{orders.length !== 1 ? 's' : ''} encontrado{orders.length !== 1 ? 's' : ''}</p>
      </div>

      <div className="orders-list">
        {orders.map(order => {
          const statusInfo = getStatusInfo(order.status)
          return (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <div className="order-info">
                  <h3>Pedido #{order.id}</h3>
                  <span className="order-date">{formatDate(order.date)}</span>
                </div>
                <div className="order-status">
                  <div className="status-badge" style={{ backgroundColor: statusInfo.color }}>
                    <span className="status-icon">{statusInfo.icon}</span>
                    <span>{statusInfo.text}</span>
                  </div>
                </div>
              </div>

              <div className="order-items">
                {order.items.map(item => (
                  <div key={item.id} className="order-item">
                    <div className="item-info">
                      <strong>{item.name}</strong>
                      <span>Quantidade: {item.quantity}</span>
                    </div>
                    <div className="item-price">
                      R$ {(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="order-footer">
                <div className="order-total">
                  <strong>Total: R$ {order.total.toFixed(2)}</strong>
                </div>
                <div className="order-actions">
                  <button 
                    className="btn-secondary"
                    onClick={() => setSelectedOrder(selectedOrder === order.id ? null : order.id)}
                  >
                    {selectedOrder === order.id ? 'Ocultar Detalhes' : 'Ver Detalhes'}
                  </button>
                  {order.status === 'entregue' && (
                    <button className="btn-primary">Comprar Novamente</button>
                  )}
                </div>
              </div>
              
              {selectedOrder === order.id && (
                <div className="order-details">
                  <h4>Detalhes do Pedido</h4>
                  
                  <div className="details-section">
                    <h5>Itens do Pedido</h5>
                    <div className="detailed-items">
                      {order.items.map(item => (
                        <div key={item.id} className="detailed-item">
                          <div className="item-image">
                            <div className="placeholder-image">📦</div>
                          </div>
                          <div className="item-details">
                            <h6>{item.name}</h6>
                            <p>Fornecedor: {item.supplier || 'AgroTech'}</p>
                            <p>Categoria: {item.category || 'Fertilizantes'}</p>
                          </div>
                          <div className="item-quantity">
                            <span>Qtd: {item.quantity}</span>
                            <span>Preço unit: R$ {item.price.toFixed(2)}</span>
                          </div>
                          <div className="item-total">
                            R$ {(item.price * item.quantity).toFixed(2)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="details-section">
                    <h5>Resumo Financeiro</h5>
                    <div className="financial-summary">
                      <div className="summary-row">
                        <span>Subtotal:</span>
                        <span>R$ {(order.total - 25.90).toFixed(2)}</span>
                      </div>
                      <div className="summary-row">
                        <span>Frete:</span>
                        <span>R$ 25,90</span>
                      </div>
                      <div className="summary-row total">
                        <span>Total:</span>
                        <span>R$ {order.total.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="details-section">
                    <h5>Informações de Entrega</h5>
                    <div className="delivery-info">
                      <p><strong>Endereço:</strong> {order.address?.address || 'Rua das Flores, 123'}</p>
                      <p><strong>Cidade:</strong> {order.address?.city || 'São Paulo'} - SP</p>
                      <p><strong>CEP:</strong> {order.address?.zipCode || '01234-567'}</p>
                      <p><strong>Método de Pagamento:</strong> {order.address?.paymentMethod === 'pix' ? 'PIX' : 'Cartão'}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default OrderHistory