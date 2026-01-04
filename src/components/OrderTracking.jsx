import { useState } from 'react'
import './OrderTracking.css'

function OrderTracking({ order, onBack }) {
  const [expandedStep, setExpandedStep] = useState(null)
  const [currentStatus, setCurrentStatus] = useState(order.status)

  const nextStatus = () => {
    const statusFlow = ['aguardando_pagamento', 'pagamento_aprovado', 'em_preparacao', 'em_transporte', 'entregue']
    const currentIndex = statusFlow.indexOf(currentStatus)
    if (currentIndex < statusFlow.length - 1) {
      setCurrentStatus(statusFlow[currentIndex + 1])
    }
  }

  const getStepDetails = (step) => {
    const details = {
      confirmado: {
        title: 'Pedido Confirmado',
        icon: '✅',
        status: 'Concluído',
        date: new Date().toLocaleDateString('pt-BR'),
        time: '14:30',
        info: 'Seu pedido foi recebido e confirmado com sucesso. Todos os itens estão disponíveis em estoque.'
      },
      pagamento: {
        title: 'Pagamento',
        icon: '💳',
        status: currentStatus !== 'aguardando_pagamento' ? 'Aprovado' : 'Processando',
        date: currentStatus !== 'aguardando_pagamento' ? new Date().toLocaleDateString('pt-BR') : '-',
        time: currentStatus !== 'aguardando_pagamento' ? '14:35' : '-',
        info: currentStatus !== 'aguardando_pagamento' 
          ? 'Pagamento aprovado via PIX. Valor: R$ ' + order.total.toFixed(2)
          : 'Aguardando confirmação do pagamento via PIX.'
      },
      preparacao: {
        title: 'Preparação',
        icon: '📦',
        status: ['em_preparacao', 'em_transporte', 'entregue'].includes(currentStatus) ? 'Em andamento' : 'Aguardando',
        date: ['em_preparacao', 'em_transporte', 'entregue'].includes(currentStatus) ? new Date().toLocaleDateString('pt-BR') : '-',
        time: ['em_preparacao', 'em_transporte', 'entregue'].includes(currentStatus) ? '15:20' : '-',
        info: ['em_preparacao', 'em_transporte', 'entregue'].includes(currentStatus)
          ? 'Produtos sendo separados no centro de distribuição. Previsão de envio: hoje às 18h.'
          : 'Aguardando aprovação do pagamento para iniciar separação.'
      },
      entrega: {
        title: 'Entrega',
        icon: '🚚',
        status: currentStatus === 'entregue' ? 'Entregue' : currentStatus === 'em_transporte' ? 'Em trânsito' : 'Aguardando',
        date: currentStatus === 'entregue' ? new Date().toLocaleDateString('pt-BR') : '-',
        time: currentStatus === 'entregue' ? '16:45' : '-',
        info: currentStatus === 'entregue' 
          ? 'Pedido entregue e recebido por: João Silva. Obrigado pela preferência!'
          : currentStatus === 'em_transporte'
          ? 'Produto saiu para entrega. Previsão: hoje até 18h. Transportadora: Logística Express'
          : 'Aguardando preparação do pedido.'
      }
    }
    return details[step]
  }

  const steps = ['confirmado', 'pagamento', 'preparacao', 'entrega']

  return (
    <div className="order-tracking">
      <button className="back-btn" onClick={onBack}>← Voltar</button>
      
      <div className="tracking-header">
        <h1>Rastreamento do Pedido</h1>
        <div className="order-info">
          <span>Pedido #{order.id}</span>
          <span>Total: R$ {order.total.toFixed(2)}</span>
        </div>
      </div>

      {currentStatus !== 'entregue' && (
        <button className="test-btn" onClick={nextStatus}>
          Avançar Status (Teste)
        </button>
      )}

      <div className="tracking-timeline">
        {steps.map((step, index) => {
          const details = getStepDetails(step)
          const isCompleted = 
            step === 'confirmado' ||
            (step === 'pagamento' && currentStatus !== 'aguardando_pagamento') ||
            (step === 'preparacao' && ['em_preparacao', 'em_transporte', 'entregue'].includes(currentStatus)) ||
            (step === 'entrega' && currentStatus === 'entregue')

          return (
            <div key={step} className={`timeline-item ${isCompleted ? 'completed' : ''}`}>
              <div className="timeline-marker">
                <div className="marker-icon">{details.icon}</div>
              </div>
              
              <div className="timeline-content">
                <div 
                  className="timeline-header"
                  onClick={() => setExpandedStep(expandedStep === step ? null : step)}
                >
                  <div className="step-title">
                    <h3>{details.title}</h3>
                    <span className={`status ${isCompleted ? 'completed' : 'pending'}`}>
                      {details.status}
                    </span>
                  </div>
                  <div className="step-time">
                    {details.date} {details.time}
                  </div>
                  <div className="expand-icon">
                    {expandedStep === step ? '▼' : '▶'}
                  </div>
                </div>

                {expandedStep === step && (
                  <div className="timeline-details">
                    <p>{details.info}</p>
                    
                    {step === 'pagamento' && isCompleted && (
                      <div className="payment-details">
                        <div className="detail-item">
                          <strong>Método:</strong> PIX
                        </div>
                        <div className="detail-item">
                          <strong>Valor:</strong> R$ {order.total.toFixed(2)}
                        </div>
                        <div className="detail-item">
                          <strong>ID Transação:</strong> PIX{order.id}2024
                        </div>
                      </div>
                    )}

                    {step === 'preparacao' && isCompleted && (
                      <div className="preparation-details">
                        <div className="detail-item">
                          <strong>Centro de Distribuição:</strong> São Paulo - SP
                        </div>
                        <div className="detail-item">
                          <strong>Previsão de Envio:</strong> Hoje às 18h
                        </div>
                        <div className="detail-item">
                          <strong>Itens:</strong> {order.items.length} produto(s)
                        </div>
                      </div>
                    )}

                    {step === 'entrega' && (
                      <div className="delivery-details">
                        {currentStatus === 'entregue' ? (
                          <>
                            <div className="detail-item">
                              <strong>Recebido por:</strong> João Silva
                            </div>
                            <div className="detail-item">
                              <strong>Data/Hora:</strong> {new Date().toLocaleDateString('pt-BR')} às 16:45
                            </div>
                          </>
                        ) : currentStatus === 'em_transporte' ? (
                          <>
                            <div className="detail-item">
                              <strong>Transportadora:</strong> Logística Express
                            </div>
                            <div className="detail-item">
                              <strong>Previsão:</strong> Hoje até 18h
                            </div>
                            <div className="detail-item">
                              <strong>Código de Rastreio:</strong> LE{order.id}BR
                            </div>
                          </>
                        ) : (
                          <div className="detail-item">
                            <strong>Status:</strong> Aguardando preparação
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default OrderTracking