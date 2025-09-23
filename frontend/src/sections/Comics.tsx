import React, { useState } from 'react'

const placeholders = Array.from({ length: 8 }).map((_, i) => `https://picsum.photos/seed/comic-${i}/400/300`)

const Comics: React.FC = () => {
  const [active, setActive] = useState<string | null>(null)
  return (
    <section className="comics">
      <div className="grid">
        {placeholders.map(src => (
          <img key={src} src={src} alt="Comic" className="thumb" onClick={() => setActive(src)} />
        ))}
      </div>
      {active && (
        <div className="lightbox" onClick={() => setActive(null)}>
          <img src={active} alt="Large comic" />
        </div>
      )}
    </section>
  )
}

export default Comics


