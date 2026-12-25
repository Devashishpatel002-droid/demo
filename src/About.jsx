import DarkMode from './DarkMode.jsx'

export default function About({ theme, changeTheme }) {
  return (
    <>
      <h1>About TextUtils</h1>
      <div className="accordion">
        <details className="accordion-item" name="about" open>
          <summary>What can I do with TextUtils?</summary>
          <p className="accordion-body">Change letter case, remove extra spaces, copy your text or clear the editor.</p>
        </details>
        <details className="accordion-item" name="about">
          <summary>How are words counted?</summary>
          <p className="accordion-body">Spaces, tabs and line breaks separate words. Reading time assumes 125 words per minute.</p>
        </details>
        <details className="accordion-item" name="about">
          <summary>Where is my text saved?</summary>
          <p className="accordion-body">Your text stays in this tab while you switch pages. Copy it before refreshing or closing the tab.</p>
        </details>
      </div>
      <DarkMode button theme={theme} changeTheme={changeTheme} />
    </>
  )
}
