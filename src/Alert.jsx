export default function Alert({ alert, dismiss }) {
  if (!alert) return null
  return (
    <div role="alert" className={`alert alert-${alert.type} alert-dismissible shadow-sm`}>
      <strong>{alert.type === 'warning' ? 'Warning' : 'Success'}: </strong>{alert.msg}
      <button type="button" className="btn-close" aria-label="Dismiss" onClick={dismiss} />
    </div>
  )
}
