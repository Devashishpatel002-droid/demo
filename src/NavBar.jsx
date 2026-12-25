import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import DarkMode from './DarkMode.jsx'

export default function Navbar({ title, aboutText = 'About', theme, changeTheme }) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <nav className="navbar navbar-expand-lg bg-body">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/" onClick={close}>{title}</Link>
        <button className="navbar-toggler" type="button" onClick={() => setOpen(!open)}
          aria-controls="menu" aria-expanded={open} aria-label="Toggle navigation">
          <span className="navbar-toggler-icon" />
        </button>
        <div id="menu" className={`collapse navbar-collapse${open ? ' show' : ''}`}>
          <div className="navbar-nav me-auto">
            <NavLink className="nav-link" to="/" end onClick={close}>Home</NavLink>
            <NavLink className="nav-link" to="/about" onClick={close}>{aboutText}</NavLink>
          </div>
          <div className="d-flex gap-3 align-items-center py-2">
            <select className="form-select form-select-sm w-auto" aria-label="Theme"
              value={theme} onChange={event => changeTheme(event.target.value)}>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
              <option value="green">Green</option>
              <option value="red">Red</option>
            </select>
            <DarkMode theme={theme} changeTheme={changeTheme} />
          </div>
        </div>
      </div>
    </nav>
  )
}
