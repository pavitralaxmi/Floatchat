import React from 'react'

type Props = {
  current: string
  onNavigate: (s: any) => void
}

const Navbar: React.FC<Props> = ({ current, onNavigate }) => {
  const items: { key: Props['current']; label: string }[] = [
    { key: 'home', label: 'Home' },
    { key: 'chatbot', label: 'Chatbot' },
    { key: 'profile', label: 'Profile' },
    { key: 'comics', label: 'Comics' },
    { key: 'visualizations', label: 'Visualizations' },
    { key: 'settings', label: 'Settings' },
    { key: 'login', label: 'Login' },
    { key: 'signup', label: 'Sign Up' }
  ]
  return (
    <header className="navbar">
      <div className="brand" onClick={() => onNavigate('home')}>
        <img src="/assets/logo.jpg" alt="FloatChat logo" />
        <span>FloatChat</span>
      </div>
      <nav>
        {items.map(it => (
          <button
            key={it.key}
            className={`nav-item ${current === it.key ? 'active' : ''}`}
            onClick={() => onNavigate(it.key)}
          >
            {it.label}
            <span className="hover-underline"/>
          </button>
        ))}
        <button
          className={`nav-item`}
          onClick={async () => {
            try {
              await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' })
            } finally {
              onNavigate('home')
            }
          }}
        >
          Logout
          <span className="hover-underline"/>
        </button>
      </nav>
    </header>
  )
}

export default Navbar


