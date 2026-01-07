import './App.css'

function App() {
  const headline = "Transforme Seus Resultados Hoje"
  const subheadline = "Descubra a solução perfeita para impulsionar seu negócio e alcançar resultados extraordinários"
  
  const beneficios = [
    {
      titulo: "Resultados Rápidos",
      descricao: "Veja resultados concretos em pouco tempo"
    },
    {
      titulo: "Soluções Personalizadas",
      descricao: "Cada projeto é único e adaptado às suas necessidades"
    },
    {
      titulo: "Suporte Dedicado",
      descricao: "Equipe especializada pronta para ajudar você"
    },
    {
      titulo: "Melhor Custo-Benefício",
      descricao: "Investimento que se paga com resultados excepcionais"
    }
  ]

  const whatsappNumber = "5579988667249" 
  const whatsappMessage = "Olá! Gostaria de saber mais sobre seus serviços."
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`

  return (
    <div className="landing-page">
      <header className="header">
        <div className="container">
          <h1 className="logo">Sua Marca</h1>
        </div>
      </header>

      <main className="main">
        <section className="hero">
          <div className="container">
            <h1 className="headline">{headline}</h1>
            <p className="subheadline">{subheadline}</p>
            <a 
              href={whatsappLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="cta-button"
            >
              <span>💬</span>
              Fale Conosco no WhatsApp
            </a>
          </div>
        </section>

        <section className="beneficios">
          <div className="container">
            <h2 className="section-title">Por Que Escolher Nossos Serviços?</h2>
            <div className="beneficios-grid">
              {beneficios.map((beneficio, index) => (
                <div key={index} className="beneficio-card">
                  <div className="beneficio-icon">{index + 1}</div>
                  <h3 className="beneficio-titulo">{beneficio.titulo}</h3>
                  <p className="beneficio-descricao">{beneficio.descricao}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="cta-section">
          <div className="container">
            <h2 className="cta-title">Pronto Para Começar?</h2>
            <p className="cta-text">Entre em contato agora e descubra como podemos ajudar você!</p>
            <a 
              href={whatsappLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="cta-button cta-button-large"
            >
              <span>💬</span>
              Fale Conosco no WhatsApp
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Sua Marca. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
