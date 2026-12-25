export default function DarkMode({ theme, changeTheme, button = false }) {
  const enabled = theme === 'dark'
  const toggle = () => changeTheme(enabled ? 'light' : 'dark')
  if (button) {
    return (
      <button type="button" className="btn btn-primary my-4" onClick={toggle}>
        Enable {enabled ? 'Light' : 'Dark'} Mode
      </button>
    )
  }
  return (
    <div className="form-check form-switch mb-0">
      <input id="darkMode" className="form-check-input" type="checkbox"
        role="switch" checked={enabled} onChange={toggle} />
      <label className="form-check-label" htmlFor="darkMode">Dark mode</label>
    </div>
  )
}
