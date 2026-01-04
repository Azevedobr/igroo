import { useState } from 'react'
import './OrderConfirmed.css'

function OrderConfirmed({ order, onViewHistory, onViewTracking }) {
  const [currentStatus, setCurrentStatus] = useState(order.status)
  
  const nextStatus = () => {
    const statusFlow = ['aguardando_pagamento', 'pagamento_aprovado', 'em_preparacao', 'em_transporte', 'entregue']
    const currentIndex = statusFlow.indexOf(currentStatus)
    if (currentIndex < statusFlow.length - 1) {
      setCurrentStatus(statusFlow[currentIndex + 1])
    }
  }
  const getStatusInfo = (status) => {
    const statusMap = {
      aguardando_pagamento: { icon: '⏳', text: 'Aguardando Pagamento', color: '#ffc107' },
      em_transporte: { icon: '🚚', text: 'Em Transporte', color: '#17a2b8' },
      entregue: { icon: '✅', text: 'Entregue', color: '#28a745' }
    }
    return statusMap[status] || statusMap.aguardando_pagamento
  }

  const statusInfo = getStatusInfo(currentStatus)

  return (
    <div className="order-confirmed-container">
      <div className="confirmation-card">
        <div className="success-icon">🎉</div>
        <h1>Pedido Confirmado!</h1>
        <p>Seu pedido foi realizado com sucesso</p>
        
        <div className="order-number">
          <strong>Pedido #{order.id}</strong>
        </div>

        <div className="order-status">
          <div className="status-badge" style={{ backgroundColor: statusInfo.color }}>
            <span className="status-icon">{statusInfo.icon}</span>
            <span>{statusInfo.text}</span>
          </div>
        </div>

        <div className="order-summary">
          <h3>Resumo do Pedido</h3>
          <div className="summary-items">
            {order.items.map(item => (
              <div key={item.id} className="summary-item">
                <div className="item-details">
                  <strong>{item.name}</strong>
                  <span>Quantidade: {item.quantity}</span>
                </div>
                <div className="item-price">
                  R$ {(item.price * item.quantity).toFixed(2)}
                </div>
              </div>
            ))}
          </div>
          
          <div className="total-section">
            <div className="total-row">
              <span>Total do Pedido:</span>
              <strong>R$ {order.total.toFixed(2)}</strong>
            </div>
          </div>
        </div>

        <div className="tracking-section">
          <h3>🚚 Rastreamento</h3>
          <div className="tracking-steps">
            <div className="step completed">
              <div className="step-icon">✅</div>
              <div className="step-info">
                <strong>Pedido Confirmado</strong>
                <span>Pedido recebido e confirmado</span>
              </div>
            </div>
            <div className={`step ${currentStatus !== 'aguardando_pagamento' ? 'completed' : ''}`}>
              <div className="step-icon">💳</div>
              <div className="step-info">
                <strong>Pagamento</strong>
                <span>Processando pagamento</span>
              </div>
            </div>
            <div className={`step ${currentStatus === 'em_preparacao' || currentStatus === 'em_transporte' || currentStatus === 'entregue' ? 'completed' : ''}`}>
              <div className="step-icon">📦</div>
              <div className="step-info">
                <strong>Preparação</strong>
                <span>Separando produtos</span>
              </div>
            </div>
            <div className={`step ${currentStatus === 'em_transporte' || currentStatus === 'entregue' ? 'completed' : ''}`}>
              <div className="step-icon">🚚</div>
              <div className="step-info">
                <strong>Entrega</strong>
                <span>A caminho do destino</span>
              </div>
            </div>

          </div>
        </div>

        <div className="action-buttons">
          <button className="btn-secondary" onClick={onViewTracking}>
            Ver Detalhes do Rastreamento
          </button>
          <button className="btn-primary" onClick={onViewHistory}>
            Ver Histórico de Pedidos
          </button>
        </div>
      </div>
    </div>
  )
}

export default OrderConfirmed