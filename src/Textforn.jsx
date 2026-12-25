import { useRef } from 'react'

export default function TextForm({ text, setText, heading, showAlert }) {
  const editor = useRef(null)
  const words = text.match(/\S+/g)?.length ?? 0
  const seconds = Math.ceil(words * 60 / 125)

  function update(value, message) {
    setText(value)
    showAlert(message)
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      showAlert('Text copied.')
    } catch {
      editor.current?.select()
      showAlert('Clipboard unavailable. Select Copy or press Ctrl+C (Cmd+C on Mac).', 'warning')
    }
  }

  function removeSpaces() {
    const cleaned = text.replace(/[ \t]+/g, ' ').replace(/^ | $/gm, '')
    update(cleaned, 'Extra spaces removed.')
  }

  return (
    <>
      <h1><label htmlFor="myBox">{heading}</label></h1>
      <textarea id="myBox" className="form-control mb-3" ref={editor} rows={8}
        value={text} onChange={event => setText(event.target.value)} />
      <fieldset className="d-flex flex-wrap gap-2" disabled={!text} aria-label="Text actions">
        <button className="btn btn-primary" onClick={() => update(text.toUpperCase(), 'Converted to uppercase.')}>Convert to Uppercase</button>
        <button className="btn btn-primary" onClick={() => update(text.toLowerCase(), 'Converted to lowercase.')}>Convert to Lowercase</button>
        <button className="btn btn-primary" onClick={() => update('', 'Text cleared.')}>Clear Text</button>
        <button className="btn btn-primary" onClick={copy}>Copy Text</button>
        <button className="btn btn-primary" onClick={removeSpaces}>Remove Extra Spaces</button>
      </fieldset>
      <section className="my-4">
        <h2>Your text summary</h2>
        <p>{words} {words === 1 ? 'word' : 'words'} and {text.length} {text.length === 1 ? 'character' : 'characters'}</p>
        <p>Estimated reading time: {Math.floor(seconds / 60)} min {seconds % 60} sec</p>
        <h2>Preview</h2>
        <p className="preview">{text || 'Enter something in the textbox above to preview it here.'}</p>
      </section>
    </>
  )
}
