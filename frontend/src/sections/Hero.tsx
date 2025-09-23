import React from 'react'

const Hero: React.FC<{ onCTA: () => void }> = ({ onCTA }) => {
  return (
    <section className="hero ocean-bg slide-in">
      <div className="hero-inner">
        <h1>Building a Sustainable Future</h1>
        <p>Momentum helps you reduce your footprint and discover eco‑friendly solutions.</p>
        <button className="cta" onClick={onCTA}>Get started</button>
      </div>
    </section>
  )
}

export default Hero


