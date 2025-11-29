import React from 'react';
import { createRoot } from 'react-dom/client';

const App = () => {
  return (
    <div style={styles.pageWrapper}>
      {/* Top Alert Bar */}
      <div style={styles.alertBar}>
        <span>🚨 ESPERE! NÃO FECHE ESSA PÁGINA AINDA</span>
      </div>

      <div style={styles.container}>
        {/* Main Card */}
        <div style={styles.card}>
          
          {/* Header Section */}
          <header style={styles.header}>
            <h1 style={styles.headline}>
              ATENÇÃO, TUTOR — <span style={styles.textRed}>OFERTA ÚNICA</span> ANTES DE SAIR!
            </h1>
            <p style={styles.subheadline}>
              Percebemos que você estava prestes a deixar a página… mas seu pet ainda pode se livrar da coceira hoje por um valor <strong>bem menor</strong>.
            </p>
          </header>

          {/* Offer Box */}
          <div style={styles.offerBox}>
            <p style={styles.offerText}>
              Preparamos uma chance exclusiva e imediata só para quem quase finalizou a compra.
            </p>
          </div>

          {/* Main Content Split */}
          <div style={styles.contentGrid}>
            {/* Left/Top: Product Image/Icon area */}
            <div style={styles.imageArea}>
              <div style={styles.badge}>💛 ALÍVIO RÁPIDO</div>
              <img 
                src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Cão feliz e saudável" 
                style={styles.productImage}
              />
              <div style={styles.caption}>100% NATURAL</div>
            </div>

            {/* Right/Bottom: Benefits & Pricing */}
            <div style={styles.detailsArea}>
              <h2 style={styles.productTitle}>🐾 PROTOCOLO ZERO COCEIRA</h2>
              <p style={styles.description}>
                O protocolo já ajudou milhares de cães e gatos com coceira, feridinhas e alergias que não melhoravam com nada.
              </p>
              
              <ul style={styles.benefitList}>
                {[
                  "Resultados em poucos dias",
                  "Método caseiro, fácil de aplicar",
                  "Sem produtos caros",
                  "Seguro para qualquer idade",
                  "Feito por especialista veterinária"
                ].map((item, index) => (
                  <li key={index} style={styles.benefitItem}>
                    <svg style={styles.checkIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Pricing Section */}
          <div style={styles.pricingSection}>
            <div style={styles.dashedBox}>
              <p style={styles.priceLabel}>OFERTA ESPECIAL DE RETENÇÃO:</p>
              <div style={styles.priceContainer}>
                <span style={styles.oldPrice}>DE R$47,00</span>
                <span style={styles.arrow}>➝</span>
                <span style={styles.newPrice}>POR APENAS R$29,00</span>
              </div>
              <p style={styles.urgencyText}>⚠️ Esta condição aparece uma única vez e expira ao fechar a página.</p>
            </div>

            <button style={styles.ctaButton} onClick={() => alert("Redirecionando para o checkout com desconto...")}>
              SIM! QUERO SALVAR MEU PET DA COCEIRA AGORA
              <span style={styles.subBtnText}>(Aplicar desconto de R$18,00 imediatamente)</span>
            </button>
            
            <button style={styles.noThanksBtn} onClick={() => alert("Oferta recusada.")}>
              Não, obrigado. Prefiro pagar o preço normal depois.
            </button>
          </div>

          {/* Footer Guarantee/Trust */}
          <div style={styles.trustFooter}>
            <div style={styles.trustItem}>🔒 Compra Segura</div>
            <div style={styles.trustItem}>⚡ Acesso Imediato</div>
            <div style={styles.trustItem}>👩‍⚕️ Aprovado por Vet</div>
          </div>

        </div>
      </div>
    </div>
  );
};

// Internal CSS-in-JS styles
const styles: Record<string, React.CSSProperties> = {
  pageWrapper: {
    minHeight: '100vh',
    backgroundColor: '#e5e7eb',
    paddingBottom: '40px',
  },
  alertBar: {
    backgroundColor: '#dc2626',
    color: 'white',
    textAlign: 'center',
    padding: '12px',
    fontWeight: '800',
    fontSize: '14px',
    letterSpacing: '1px',
    textTransform: 'uppercase',
    boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
  },
  container: {
    maxWidth: '800px',
    margin: '20px auto',
    padding: '0 15px',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: '16px',
    boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
    overflow: 'hidden',
    border: '1px solid #d1d5db',
  },
  header: {
    padding: '30px 20px',
    textAlign: 'center',
    borderBottom: '1px solid #f3f4f6',
  },
  headline: {
    margin: '0 0 15px 0',
    fontSize: '28px',
    lineHeight: '1.2',
    color: '#111827',
    fontWeight: '800',
  },
  textRed: {
    color: '#dc2626',
    textDecoration: 'underline',
  },
  subheadline: {
    fontSize: '18px',
    color: '#4b5563',
    maxWidth: '600px',
    margin: '0 auto',
    lineHeight: '1.5',
  },
  offerBox: {
    backgroundColor: '#fef3c7', // Yellow background for alert
    padding: '15px',
    textAlign: 'center',
    borderBottom: '1px solid #fcd34d',
  },
  offerText: {
    margin: 0,
    color: '#92400e',
    fontWeight: '600',
    fontSize: '16px',
  },
  contentGrid: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: '30px',
    gap: '30px',
  },
  imageArea: {
    flex: '1 1 300px',
    position: 'relative',
    textAlign: 'center',
  },
  badge: {
    position: 'absolute',
    top: '-10px',
    left: '-10px',
    backgroundColor: '#facc15',
    color: '#713f12',
    padding: '8px 16px',
    borderRadius: '20px',
    fontWeight: 'bold',
    fontSize: '14px',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
    zIndex: 10,
  },
  productImage: {
    width: '100%',
    height: 'auto',
    borderRadius: '12px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    objectFit: 'cover',
    maxHeight: '300px',
  },
  caption: {
    marginTop: '10px',
    fontSize: '14px',
    color: '#059669',
    fontWeight: '700',
    letterSpacing: '1px',
  },
  detailsArea: {
    flex: '1 1 350px',
  },
  productTitle: {
    marginTop: 0,
    marginBottom: '10px',
    fontSize: '24px',
    color: '#1f2937',
    fontWeight: '700',
  },
  description: {
    color: '#4b5563',
    lineHeight: '1.5',
    marginBottom: '20px',
  },
  benefitList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
  },
  benefitItem: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '12px',
    fontSize: '16px',
    color: '#374151',
  },
  checkIcon: {
    width: '20px',
    height: '20px',
    color: '#16a34a', // Green check
    marginRight: '10px',
    flexShrink: 0,
  },
  pricingSection: {
    backgroundColor: '#f9fafb',
    padding: '30px',
    textAlign: 'center',
    borderTop: '1px solid #e5e7eb',
  },
  dashedBox: {
    border: '2px dashed #dc2626',
    borderRadius: '12px',
    padding: '20px',
    backgroundColor: '#fff',
    maxWidth: '500px',
    margin: '0 auto 25px auto',
  },
  priceLabel: {
    margin: '0 0 10px 0',
    fontSize: '14px',
    color: '#6b7280',
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  priceContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '15px',
    flexWrap: 'wrap',
    marginBottom: '10px',
  },
  oldPrice: {
    textDecoration: 'line-through',
    color: '#9ca3af',
    fontSize: '20px',
    fontWeight: '500',
  },
  arrow: {
    fontSize: '24px',
    color: '#4b5563',
  },
  newPrice: {
    color: '#dc2626',
    fontSize: '32px',
    fontWeight: '800',
  },
  urgencyText: {
    fontSize: '13px',
    color: '#b91c1c',
    margin: 0,
    fontStyle: 'italic',
  },
  ctaButton: {
    background: 'linear-gradient(to bottom, #16a34a, #15803d)',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    padding: '20px 30px',
    fontSize: '20px',
    fontWeight: '700',
    cursor: 'pointer',
    width: '100%',
    maxWidth: '500px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1), 0 10px 15px -3px rgba(22, 163, 74, 0.4)',
    transition: 'transform 0.1s',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    margin: '0 auto',
  },
  subBtnText: {
    fontSize: '14px',
    marginTop: '5px',
    fontWeight: '400',
    opacity: 0.9,
  },
  noThanksBtn: {
    background: 'none',
    border: 'none',
    color: '#9ca3af',
    textDecoration: 'underline',
    marginTop: '20px',
    cursor: 'pointer',
    fontSize: '14px',
  },
  trustFooter: {
    display: 'flex',
    justifyContent: 'center',
    gap: '20px',
    padding: '20px',
    backgroundColor: '#f3f4f6',
    borderTop: '1px solid #e5e7eb',
    flexWrap: 'wrap',
  },
  trustItem: {
    fontSize: '12px',
    color: '#6b7280',
    fontWeight: '600',
    textTransform: 'uppercase',
  },
};

const root = createRoot(document.getElementById('root'));
root.render(<App />);
