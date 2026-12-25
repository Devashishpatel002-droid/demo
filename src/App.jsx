import { useEffect, useState } from 'react'
import { HashRouter, Routes, Route } from 'react-router-dom'
import Navbar from './NavBar.jsx'
import TextForm from './Textforn.jsx'
import Alert from './Alert.jsx'
import About from './About.jsx'

export default function App() {
  const [theme, setTheme] = useState('light')
  const [alert, setAlert] = useState(null)
  const [text, setText] = useState('')
  const dark = theme === 'dark' || theme === 'red'

  useEffect(() => {
    if (!alert) return
    const timer = setTimeout(() => setAlert(null), alert.type === 'warning' ? 6000 : 2000)
    return () => clearTimeout(timer)
  }, [alert])

  function showAlert(msg, type = 'success') {
    setAlert({ msg, type })
  }

  function changeTheme(next) {
    setTheme(next)
    showAlert(`${next[0].toUpperCase() + next.slice(1)} mode enabled.`)
  }

  return (
    <HashRouter>
      <div className={`app theme-${theme}`} data-bs-theme={dark ? 'dark' : 'light'}>
        <Navbar title="TextUtils" theme={theme} changeTheme={changeTheme} />
        <Alert alert={alert} dismiss={() => setAlert(null)} />
        <main className="container py-4">
          <Routes>
            <Route path="/" element={
              <TextForm text={text} setText={setText} showAlert={showAlert}
                heading="Enter the text to analyze below" />
            } />
            <Route path="/about" element={<About theme={theme} changeTheme={changeTheme} />} />
          </Routes>
        </main>
      </div>
    </HashRouter>
  )
}
