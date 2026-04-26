import './App.css'

function App() {
  return (
    <div className="app">
      <header className="header">
        <div className="container">
          <div className="logo">
            <span className="logo-icon">🏸</span>
            <span className="logo-text">Celler Badminton-Club e.V.</span>
          </div>
          <nav className="nav">
            <a href="#start" className="nav-link active">Startseite</a>
            <a href="#verein" className="nav-link">Über uns</a>
            <a href="#training" className="nav-link">Training</a>
            <a href="#kontakt" className="nav-link">Kontakt</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="start">
          <div className="container">
            <h1>Willkommen beim Celler Badminton-Club e.V.</h1>
            <p className="hero-subtitle">
              Vom Hobbyspieler bis zum ambitionierten Turnierspieler, von frühster Kindheit bis ins hohe Alter − bei uns findet jeder das passende Angebot.
            </p>
          </div>
        </section>

        <section className="info-section" id="verein">
          <div className="container">
            <div className="info-grid">
              <div className="info-card">
                <div className="card-icon">🎯</div>
                <h3>Sportlich</h3>
                <p>Wettkampfsport und Turnierteilnahmen für ambitionierte Spieler</p>
              </div>
              <div className="info-card">
                <div className="card-icon">🎉</div>
                <h3>Gesellig</h3>
                <p>Freizeitspaß und Gemeinschaftsveranstaltungen für alle</p>
              </div>
              <div className="info-card">
                <div className="card-icon">👶</div>
                <h3>Familiär</h3>
                <p>Kindertraining und Jugendarbeit von klein auf</p>
              </div>
            </div>
          </div>
        </section>

        <section className="cta-section">
          <div className="container">
            <h2>Entdecken Sie unseren Sport</h2>
            <p>Wir freuen uns auf Sie!</p>
            <a href="#kontakt" className="cta-button">Kontakt aufnehmen</a>
          </div>
        </section>
      </main>

      <footer className="footer" id="kontakt">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h4>Celler Badminton-Club e.V.</h4>
              <p>INFO@cellerbc.de</p>
            </div>
            <div className="footer-section">
              <h4>Rechtliches</h4>
              <a href="#datenschutz">Datenschutzerklärung</a>
              <a href="#impressum">Impressum</a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 Celler Badminton-Club e.V.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App