import { useState } from 'react'
import './LandingPage.css'

function LandingPage({ onGetStarted }) {
  const [email, setEmail] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    onGetStarted()
  }

  return (
    <div className="landing-page">
      <header className="landing-header">
        <div className="container">
          <div className="logo">
            <span className="logo-icon">🌾</span>
            <span className="logo-text">Kampo</span>
          </div>
          <nav className="nav-menu">
            <a href="#home">Home</a>
            <a href="#sobre">Sobre nós</a>
            <a href="#contato">Contato</a>
          </nav>
          <button className="cta-button" onClick={onGetStarted}>
            Começar Agora
          </button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-overlay">
          <div className="container">
            <div className="hero-content">
              <h1>Marketplace Inteligente de Insumos Agrícolas</h1>
              <p>Compare preços, receba sugestões com IA e compre diretamente dos melhores fornecedores</p>
              <form onSubmit={handleSubmit} className="hero-form">
                <button type="submit">Começar Gratuitamente</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2>Por que escolher o AgroMarket?</h2>
          <div className="features-grid">
            <div className="feature">
              <div className="feature-icon">💰</div>
              <h3>Compare Preços</h3>
              <p>Encontre os melhores preços de múltiplos fornecedores em um só lugar</p>
            </div>
            <div className="feature">
              <div className="feature-icon">🤖</div>
              <h3>IA Inteligente</h3>
              <p>Receba sugestões personalizadas baseadas no seu perfil e necessidades</p>
            </div>
            <div className="feature">
              <div className="feature-icon">🛒</div>
              <h3>Compra Direta</h3>
              <p>Finalize suas compras diretamente na plataforma com segurança</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2>Pronto para revolucionar suas compras agrícolas?</h2>
          <button className="cta-button-large" onClick={onGetStarted}>
            Começar Agora - É Grátis
          </button>
        </div>
      </section>

      <footer className="landing-footer">
        <div className="container">
          <p>&copy; 2024 AgroMarket. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage