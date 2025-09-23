import React from 'react'

const Settings: React.FC<{ dark: boolean; setDark: (v: boolean) => void }> = ({ dark, setDark }) => {
  return (
    <section className="settings card slide-in">
      <h2>Settings</h2>
      <div className="row">
        <div>
          <strong>Theme</strong>
          <div className="muted">Light / Dark using logo colors</div>
        </div>
        <label className="switch">
          <input type="checkbox" checked={dark} onChange={e => setDark(e.target.checked)} />
          <span className="slider" />
        </label>
      </div>
      <div className="row">
        <div>
          <strong>Notifications</strong>
          <div className="muted">Get updates about chats and comics</div>
        </div>
        <div className="choices">
          <label><input type="checkbox" defaultChecked /> Email</label>
          <label><input type="checkbox" /> Push</label>
          <label><input type="checkbox" /> SMS</label>
        </div>
      </div>
    </section>
  )
}

export default Settings


