import React, { useState } from 'react'

const Profile: React.FC = () => {
  const [bio, setBio] = useState('Ocean explorer. Comics lover. AI enthusiast.')
  return (
    <section className="profile card slide-in">
      <div className="avatar" aria-label="Profile Avatar">FC</div>
      <div className="info">
        <h2>your_username</h2>
        <textarea value={bio} onChange={e => setBio(e.target.value)} />
        <div className="stats">
          <div><strong>Chats</strong><span>128</span></div>
          <div><strong>Comics</strong><span>42</span></div>
          <div><strong>Streak</strong><span>7 days</span></div>
        </div>
      </div>
    </section>
  )
}

export default Profile


