import { useState } from 'react'
import './FAQ.css'

function FAQ({ onBack }) {
  const [expandedItem, setExpandedItem] = useState(null)

  const faqData = [
    {
      id: 1,
      question: "Como faço para criar uma conta?",
      answer: "Para criar uma conta, clique em 'Começar Agora' na página inicial e preencha seus dados. Você pode se cadastrar como Produtor Rural ou Fornecedor de Insumos."
    },
    {
      id: 2,
      question: "Quais formas de pagamento são aceitas?",
      answer: "Aceitamos PIX (aprovação imediata), cartão de crédito/débito e boleto bancário com vencimento em 3 dias úteis."
    },
    {
      id: 3,
      question: "Como funciona o frete?",
      answer: "O frete é calculado automaticamente baseado no seu CEP. Os valores variam de R$ 15,90 (SP) até R$ 55,90 (AM). Digite seu CEP no checkout para ver o valor exato."
    },
    {
      id: 4,
      question: "Posso rastrear meu pedido?",
      answer: "Sim! Após a confirmação do pedido, você pode acompanhar todas as etapas: confirmação, pagamento, preparação e entrega através da área 'Meus Pedidos'."
    },
    {
      id: 5,
      question: "Como funciona a comparação de preços?",
      answer: "Nossa plataforma compara automaticamente os preços de diferentes fornecedores para o mesmo produto, mostrando as melhores opções disponíveis."
    },
    {
      id: 6,
      question: "O que é a IA de recomendações?",
      answer: "Nossa inteligência artificial analisa seu perfil e histórico de compras para sugerir produtos ideais para sua propriedade e necessidades específicas."
    },
    {
      id: 7,
      question: "Como me tornar um fornecedor?",
      answer: "Cadastre-se como 'Fornecedor de Insumos' e envie seus documentos para análise. Após aprovação, você poderá cadastrar e vender seus produtos na plataforma."
    },
    {
      id: 8,
      question: "Qual o prazo de entrega?",
      answer: "O prazo varia conforme sua localização e o produto. Geralmente entre 2-7 dias úteis. O prazo exato é informado no checkout antes da finalização."
    },
    {
      id: 9,
      question: "Posso cancelar meu pedido?",
      answer: "Sim, você pode cancelar seu pedido até o momento da preparação. Após o envio, entre em contato com nosso suporte para verificar as opções."
    },
    {
      id: 10,
      question: "Como entrar em contato com o suporte?",
      answer: "Você pode nos contatar via chat online, e-mail (suporte@kampo.com), telefone (11) 9999-9999 ou através da seção Suporte no seu perfil."
    }
  ]

  const toggleItem = (id) => {
    setExpandedItem(expandedItem === id ? null : id)
  }

  return (
    <div className="faq-container">
      <button className="back-btn" onClick={onBack}>
        ← Voltar
      </button>

      <div className="faq-header">
        <h1>❓ Perguntas Frequentes</h1>
        <p>Encontre respostas para as dúvidas mais comuns sobre o Kampo</p>
      </div>

      <div className="faq-content">
        <div className="faq-list">
          {faqData.map(item => (
            <div key={item.id} className={`faq-item ${expandedItem === item.id ? 'expanded' : ''}`}>
              <div 
                className="faq-question"
                onClick={() => toggleItem(item.id)}
              >
                <h3>{item.question}</h3>
                <span className="expand-icon">
                  {expandedItem === item.id ? '−' : '+'}
                </span>
              </div>
              
              {expandedItem === item.id && (
                <div className="faq-answer">
                  <p>{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="faq-contact">
          <h3>Não encontrou sua resposta?</h3>
          <p>Nossa equipe está pronta para ajudar você!</p>
          <div className="contact-options">
            <button className="btn-primary">💬 Chat Online</button>
            <button className="btn-secondary">📧 Enviar E-mail</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FAQ