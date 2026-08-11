import "./App.css";

function App() {
  return (
    <div className="app">
      {/* Navigation */}
      <header className="navbar">
        <div className="logo">
          <div className="logo-icon">S</div>
          <span>Sunu Boutik</span>
        </div>

        <nav>
          <a href="#fonctionnalites">Fonctionnalités</a>
          <a href="#comment-ca-marche">Comment ça marche</a>
          <a href="#tarifs">Tarifs</a>
        </nav>

        <div className="nav-actions">
          <button className="btn-login">Se connecter</button>
          <button className="btn-primary">Créer mon compte</button>
        </div>
      </header>

      {/* Hero */}
      <main>
        <section className="hero">
          <div className="hero-content">
            <div className="badge">
              ✨ La gestion de crédit, simplement
            </div>

            <h1>
              Fini le carnet papier.
              <br />
              <span>Gérez vos crédits facilement.</span>
            </h1>

            <p>
              Sunu Boutik permet aux boutiquiers de gérer leurs clients,
              leurs crédits et leurs remboursements depuis une seule
              plateforme.
            </p>

            <div className="hero-buttons">
              <button className="btn-primary btn-large">
                Commencer gratuitement →
              </button>

              <button className="btn-secondary btn-large">
                Découvrir Sunu Boutik
              </button>
            </div>

            <div className="hero-info">
              <div>
                <strong>5 clients</strong>
                <span>Gratuitement</span>
              </div>

              <div>
                <strong>2 500 FCFA</strong>
                <span>/ mois au-delà</span>
              </div>

              <div>
                <strong>3 langues</strong>
                <span>FR · EN · PT</span>
              </div>
            </div>
          </div>

          {/* Dashboard aperçu */}
          <div className="dashboard-preview">
            <div className="preview-header">
              <div>
                <small>Tableau de bord</small>
                <h3>Bonjour, Boutiquier 👋</h3>
              </div>

              <div className="preview-avatar">B</div>
            </div>

            <div className="stats-grid">
              <div className="stat-card">
                <span>Total des créances</span>
                <strong>485 000 FCFA</strong>
                <small>↑ 12% ce mois</small>
              </div>

              <div className="stat-card">
                <span>Clients</span>
                <strong>5</strong>
                <small>clients actifs</small>
              </div>

              <div className="stat-card">
                <span>En retard</span>
                <strong>2</strong>
                <small>à relancer</small>
              </div>
            </div>

            <div className="preview-list">
              <div className="list-title">
                <strong>Derniers crédits</strong>
                <span>Voir tout →</span>
              </div>

              <div className="client-row">
                <div className="client-avatar">AM</div>
                <div className="client-info">
                  <strong>Abdoulaye Mbaye</strong>
                  <span>Riz · 10 kg</span>
                </div>
                <strong>25 000 FCFA</strong>
              </div>

              <div className="client-row">
                <div className="client-avatar">FD</div>
                <div className="client-info">
                  <strong>Fatou Diop</strong>
                  <span>Huile · 5 L</span>
                </div>
                <strong>12 500 FCFA</strong>
              </div>

              <div className="client-row">
                <div className="client-avatar">OM</div>
                <div className="client-info">
                  <strong>Ousmane Ndiaye</strong>
                  <span>Sucre · 5 kg</span>
                </div>
                <strong>7 500 FCFA</strong>
              </div>
            </div>
          </div>
        </section>

        {/* Fonctionnalités */}
        <section id="fonctionnalites" className="section">
          <div className="section-heading">
            <span>POUR LES BOUTIQUIERS</span>
            <h2>Tout votre carnet dans une seule application</h2>
            <p>
              Remplacez votre cahier papier par une gestion numérique,
              simple et sécurisée.
            </p>
          </div>

          <div className="features">
            <div className="feature-card">
              <div className="feature-icon">👥</div>
              <h3>Vos clients</h3>
              <p>
                Enregistrez vos clients et consultez rapidement leur
                solde et leur historique.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🧾</div>
              <h3>Vos crédits</h3>
              <p>
                Enregistrez chaque emprunt avec l'article, la quantité,
                le montant et la date d'échéance.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3>Vos remboursements</h3>
              <p>
                Enregistrez les remboursements complets ou partiels et
                gardez automatiquement le bon solde.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🔔</div>
              <h3>Vos rappels</h3>
              <p>
                Préparez les notifications et rappels pour aider vos
                clients à respecter leurs échéances.
              </p>
            </div>
          </div>
        </section>

        {/* Comment ça marche */}
        <section id="comment-ca-marche" className="how-section">
          <div className="section-heading">
            <span>COMMENT ÇA MARCHE ?</span>
            <h2>Simple comme votre carnet</h2>
          </div>

          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Créez votre compte</h3>
              <p>Inscrivez votre boutique en quelques minutes.</p>
            </div>

            <div className="step">
              <div className="step-number">2</div>
              <h3>Ajoutez vos clients</h3>
              <p>Enregistrez les clients à qui vous accordez du crédit.</p>
            </div>

            <div className="step">
              <div className="step-number">3</div>
              <h3>Enregistrez les crédits</h3>
              <p>Notez chaque emprunt directement dans Sunu Boutik.</p>
            </div>

            <div className="step">
              <div className="step-number">4</div>
              <h3>Suivez les remboursements</h3>
              <p>Consultez les soldes et les paiements en temps réel.</p>
            </div>
          </div>
        </section>

        {/* Tarifs */}
        <section id="tarifs" className="pricing-section">
          <div className="section-heading">
            <span>DES TARIFS SIMPLES</span>
            <h2>Commencez gratuitement</h2>
            <p>
              Testez Sunu Boutik avec vos premiers clients sans payer.
            </p>
          </div>

          <div className="pricing-card">
            <div>
              <span className="pricing-label">GRATUIT</span>
              <h3>5 clients</h3>
              <p>
                Gérez gratuitement jusqu'à 5 clients dans votre carnet
                numérique.
              </p>
            </div>

            <div className="pricing-price">
              <strong>0 FCFA</strong>
              <span>pour commencer</span>
            </div>

            <button className="btn-primary btn-large">
              Créer mon compte
            </button>
          </div>

          <p className="paid-note">
            Au-delà de 5 clients : <strong>2 500 FCFA / mois</strong>
          </p>
        </section>
      </main>

      {/* Footer */}
      <footer>
        <div className="logo">
          <div className="logo-icon">S</div>
          <span>Sunu Boutik</span>
        </div>

        <p>© 2026 Sunu Boutik. Gestion digitale du crédit boutique.</p>
      </footer>
    </div>
  );
}

export default App;